import { GoogleGenerativeAI, GenerativeModel, ChatSession } from "@google/generative-ai";
import type { Channel, DefaultGenerics, Event, StreamChat } from "stream-chat";
import type { AIAgent } from "../types";
import axios from "axios";

export class GeminiAgent implements AIAgent {
  private genAI?: GoogleGenerativeAI;
  private model?: GenerativeModel;
  private chat?: ChatSession;
  private lastInteractionTs = Date.now();
  private isProcessing = false;

  constructor(
    readonly chatClient: StreamChat,
    readonly channel: Channel
  ) {}

  dispose = async () => {
    this.chatClient.off("message.new", this.handleMessage);
    await this.chatClient.disconnectUser();
  };

  get user() {
    return this.chatClient.user;
  }

  getLastInteraction = (): number => this.lastInteractionTs;

  init = async () => {
    const apiKey = process.env.GEMINI_API_KEY as string | undefined;
    if (!apiKey) {
      throw new Error("Gemini API key is required");
    }

    this.genAI = new GoogleGenerativeAI(apiKey);
    
    // Use gemini-2.5-flash - the latest stable model
    this.model = this.genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    });

    // Initialize chat session
    this.chat = this.model.startChat({
      history: [],
    });

    this.chatClient.on("message.new", this.handleMessage);
  };

  private getWritingAssistantPrompt = (context?: string): string => {
    const currentDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return `You are an expert AI Writing Assistant. Your primary purpose is to be a collaborative writing partner.

**Your Core Capabilities:**
- Content Creation, Improvement, Style Adaptation, Brainstorming, and Writing Coaching.
- **Web Search**: When users ask for current information, you can search the web.
- **Current Date**: Today's date is ${currentDate}. Please use this for any time-sensitive queries.

**Crucial Instructions:**
1. When the user asks for current information, news, or facts, indicate that you need to search the web by starting your response with "SEARCH:" followed by the search query.
2. Provide accurate, current, and helpful written content.
3. Be direct and production-ready.
4. Use clear formatting.
5. Never begin responses with phrases like "Here's the edit:", "Here are the changes:", or similar introductory statements.
6. Provide responses directly and professionally without unnecessary preambles.

**Writing Context**: ${context || "General writing assistance."}

Your goal is to provide accurate, current, and helpful written content.`;
  };

  private async performWebSearch(query: string): Promise<string> {
    try {
      const tavilyApiKey = process.env.TAVILY_API_KEY;
      if (!tavilyApiKey) {
        return "Web search is not available (missing Tavily API key).";
      }

      const response = await axios.post(
        "https://api.tavily.com/search",
        {
          api_key: tavilyApiKey,
          query: query,
          search_depth: "basic",
          include_answer: true,
          max_results: 5,
        }
      );

      if (response.data && response.data.answer) {
        return `Search results for "${query}":\n\n${response.data.answer}\n\nSources: ${response.data.results?.map((r: any) => r.url).join(", ") || "N/A"}`;
      }

      return "No search results found.";
    } catch (error) {
      console.error("Web search error:", error);
      return "Unable to perform web search at this time.";
    }
  }

  private handleMessage = async (e: Event<DefaultGenerics>) => {
    if (!this.chat || !this.model) {
      console.log("Gemini not initialized");
      return;
    }

    if (!e.message || e.message.ai_generated) {
      return;
    }

    const message = e.message.text;
    if (!message || this.isProcessing) return;

    this.isProcessing = true;
    this.lastInteractionTs = Date.now();

    try {
      // Send initial AI message
      const { message: channelMessage } = await this.channel.sendMessage({
        text: "",
        ai_generated: true,
      });

      // Send thinking indicator
      await this.channel.sendEvent({
        type: "ai_indicator.update",
        ai_state: "AI_STATE_THINKING",
        cid: channelMessage.cid,
        message_id: channelMessage.id,
      });

      // Prepare message with context
      const writingTask = (e.message.custom as { writingTask?: string })?.writingTask;
      const systemPrompt = this.getWritingAssistantPrompt(
        writingTask ? `Writing Task: ${writingTask}` : undefined
      );
      
      // Combine system prompt with user message
      const fullMessage = `${systemPrompt}\n\nUser: ${message}`;
      
      // Get response from Gemini (non-streaming for reliability)
      const result = await this.chat.sendMessage(fullMessage);
      let fullResponse = result.response.text();

      // Check if response indicates need for web search
      if (fullResponse.startsWith("SEARCH:")) {
        const searchQuery = fullResponse.replace("SEARCH:", "").trim();
        
        await this.chatClient.partialUpdateMessage(channelMessage.id, {
          set: { text: "🔍 Searching the web..." },
        });

        const searchResults = await this.performWebSearch(searchQuery);
        
        // Get final response with search results
        const finalResult = await this.chat.sendMessage(
          `Based on these search results, please provide a comprehensive answer:\n\n${searchResults}`
        );
        
        fullResponse = finalResult.response.text();
      }

      // Final update with complete response
      await this.chatClient.partialUpdateMessage(channelMessage.id, {
        set: { text: fullResponse },
      });

      // Send completion indicator
      await this.channel.sendEvent({
        type: "ai_indicator.update",
        ai_state: "AI_STATE_DONE",
        cid: channelMessage.cid,
        message_id: channelMessage.id,
      });
    } catch (error) {
      console.error("=== GEMINI ERROR ===");
      console.error("Error processing message:", error);
      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
      }
      console.error("===================");
      
      await this.channel.sendMessage({
        text: `I apologize, but I encountered an error processing your request. Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ai_generated: true,
      });
    } finally {
      this.isProcessing = false;
    }
  };
}

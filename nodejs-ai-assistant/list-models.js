// List available Gemini models for your API key
const axios = require("axios");
require("dotenv/config");

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY not found in .env file");
  process.exit(1);
}

console.log("Checking Gemini API key:", apiKey.substring(0, 15) + "...");
console.log("");

async function listModels() {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    console.log("Fetching available models...\n");
    
    const response = await axios.get(url);
    
    if (response.data && response.data.models) {
      console.log("✅ API Key is valid!");
      console.log(`\nFound ${response.data.models.length} available models:\n`);
      console.log("=".repeat(60));
      
      response.data.models.forEach((model, index) => {
        console.log(`\n${index + 1}. ${model.name}`);
        console.log(`   Display Name: ${model.displayName}`);
        console.log(`   Description: ${model.description}`);
        if (model.supportedGenerationMethods) {
          console.log(`   Supported Methods: ${model.supportedGenerationMethods.join(", ")}`);
        }
      });
      
      console.log("\n" + "=".repeat(60));
      
      // Find models that support generateContent
      const contentModels = response.data.models.filter(m => 
        m.supportedGenerationMethods && 
        m.supportedGenerationMethods.includes("generateContent")
      );
      
      if (contentModels.length > 0) {
        console.log("\n✅ Models that support generateContent:");
        contentModels.forEach(m => {
          const modelId = m.name.replace("models/", "");
          console.log(`   - ${modelId}`);
        });
        console.log("\n💡 Use one of these model names in GeminiAgent.ts");
      } else {
        console.log("\n❌ No models support generateContent with this API key");
      }
      
    } else {
      console.log("❌ No models found");
    }
    
  } catch (error) {
    console.error("❌ Error fetching models:");
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
      console.error(`Message: ${JSON.stringify(error.response.data, null, 2)}`);
      
      if (error.response.status === 400) {
        console.log("\n🔧 SOLUTION:");
        console.log("Your API key might not have the Generative Language API enabled.");
        console.log("\nSteps to fix:");
        console.log("1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com");
        console.log("2. Make sure you're in the correct Google Cloud project");
        console.log("3. Click 'ENABLE' to enable the Generative Language API");
        console.log("4. Wait a few minutes for it to activate");
        console.log("5. Try again");
      }
    } else {
      console.error(error.message);
    }
  }
}

listModels();

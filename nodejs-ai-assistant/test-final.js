// Final test with gemini-2.5-flash
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv/config");

const apiKey = process.env.GEMINI_API_KEY;

async function testGemini() {
  console.log("Testing gemini-2.5-flash model...\n");
  
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  
  try {
    const result = await model.generateContent("Write a short haiku about coding");
    const response = await result.response;
    const text = response.text();
    
    console.log("✅ SUCCESS!\n");
    console.log("Response from Gemini 2.5 Flash:");
    console.log("=".repeat(60));
    console.log(text);
    console.log("=".repeat(60));
    console.log("\n🎉 Gemini is working! Your chatbot should work now.");
    console.log("\nRestart the backend server and try the app!");
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

testGemini();

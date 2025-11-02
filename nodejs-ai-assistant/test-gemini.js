// Test script to check available Gemini models
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv/config");

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY not found in .env file");
  process.exit(1);
}

console.log("Testing Gemini API with key:", apiKey.substring(0, 10) + "...");
console.log("");

const genAI = new GoogleGenerativeAI(apiKey);

// Try different model names
const modelsToTry = [
  "gemini-pro",
  "gemini-1.5-pro",
  "gemini-1.5-flash",
  "gemini-1.5-flash-latest",
  "gemini-1.5-pro-latest",
  "models/gemini-pro",
  "models/gemini-1.5-flash",
];

async function testModel(modelName) {
  try {
    console.log(`\nTrying model: ${modelName}`);
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("Hello, say hi!");
    const response = await result.response;
    const text = response.text();
    console.log(`✅ SUCCESS with ${modelName}`);
    console.log(`Response: ${text.substring(0, 100)}...`);
    return true;
  } catch (error) {
    console.log(`❌ FAILED with ${modelName}`);
    console.log(`Error: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log("Testing different Gemini model names...\n");
  console.log("=".repeat(60));
  
  for (const modelName of modelsToTry) {
    const success = await testModel(modelName);
    if (success) {
      console.log("\n" + "=".repeat(60));
      console.log(`\n🎉 FOUND WORKING MODEL: ${modelName}\n`);
      console.log("Update GeminiAgent.ts line 39 to use this model name.");
      console.log("=".repeat(60));
      break;
    }
  }
}

main().catch(console.error);

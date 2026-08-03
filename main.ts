import { crawlApplication } from "./crawler/pageCrawler";
import { generateTestCases } from "./llm/llmService";
import fs from "fs";
import path from "path";

async function main() {

    console.log("======================================");
    console.log(" AI Test Case Generator Started");
    console.log("======================================");

    // Application URL
    const applicationUrl =
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

    // Step 1 - MCP (Playwright)
    console.log("\nStep 1 : Discovering Application...");

    const applicationData = await crawlApplication(applicationUrl);

    console.log("Application Discovery Completed.");

    // Step 2 - LLM + RAG
    console.log("\nStep 2 : Generating AI Test Cases...");

    const aiResponse = await generateTestCases(applicationData);

    // Step 3 - Save Output
    const outputFolder = path.join(__dirname, "output");

    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder);
    }

    const outputFile = path.join(
        outputFolder,
        "GeneratedTestCases.md"
    );

    fs.writeFileSync(outputFile, aiResponse ?? "");

    console.log("\nTest Cases Generated Successfully.");

    console.log("\nSaved to:");

    console.log(outputFile);

    console.log("\n======================================");
    console.log(" AI Pipeline Completed");
    console.log("======================================");

}

main();
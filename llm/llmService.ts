import OpenAI from "openai";
import { loadKnowledgeBase } from "../rag/knowledge";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "demo-key"
});

export async function generateTestCases(applicationData: any) {

    const knowledge = loadKnowledgeBase();

    const prompt = `

You are a Senior QA Automation Architect.

You have two inputs.

---------------------------------------------------
APPLICATION DISCOVERY (MCP)
---------------------------------------------------

${JSON.stringify(applicationData, null, 2)}

---------------------------------------------------
ENTERPRISE KNOWLEDGE BASE (RAG)
---------------------------------------------------

${knowledge}

---------------------------------------------------
YOUR TASK
---------------------------------------------------

Generate a complete automation design document.

Include the following sections.

1. Functional Test Cases

2. Negative Test Cases

3. Boundary Value Test Cases

4. Validation Rules

5. Selenium Locator Suggestions

6. Playwright Locator Suggestions

7. Synthetic Test Data

8. SQL Injection Test Data

9. XSS Test Data

10. API Test Scenarios

11. Database Validation Scenarios

12. Automation Priority

13. Regression Suite Recommendation

14. Smoke Suite Recommendation

15. Risk Analysis

16. Expected Results

17. Preconditions

18. Post Conditions

19. Test Execution Order

20. Automation Complexity

Return everything in proper Markdown format.

`;

    const response = await client.chat.completions.create({

        model: "gpt-4o-mini",

        messages: [

            {
                role: "system",
                content:
                    "You are an Expert QA Automation Architect."
            },

            {
                role: "user",
                content: prompt
            }

        ],

        temperature: 0.2

    });

    return response.choices[0].message.content;

}
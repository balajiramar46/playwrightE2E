import fs from "fs";
import path from "path";

export function loadKnowledgeBase(): string {

    const knowledgeFolder = path.join(__dirname, "../knowledge");

    const files = fs.readdirSync(knowledgeFolder);

    let knowledge = "";

    for (const file of files) {

        if (file.endsWith(".md")) {

            const content = fs.readFileSync(
                path.join(knowledgeFolder, file),
                "utf8"
            );

            knowledge += "\n\n";
            knowledge += content;
        }

    }

    return knowledge;
}
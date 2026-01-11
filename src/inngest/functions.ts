import { inngest } from "./client";
import { google } from '@ai-sdk/google';
import { generateText } from "ai"

export const demoGenerate = inngest.createFunction(
    { id: "demo-generate" },
    { event: "demo/generate" },
    async ({ step }) => {
        await step.run("generate-text", async () => {
            return await generateText({
                model: google('gemma-3-27b-it'),
                prompt: 'Write a vegetarian lasagna recipe for 4 people.',
            });
        })
    },
);
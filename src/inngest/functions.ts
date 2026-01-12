import { firecrawl } from "@/lib/firecrawl";
import { inngest } from "./client";
import { google } from '@ai-sdk/google';
import { generateText } from "ai"

const URL_REGEX = /https?:\/\/[^\s]+/g;

export const demoGenerate = inngest.createFunction(
    { id: "demo-generate" },
    { event: "demo/generate" },
    async ({ event, step }) => {
        const { prompt } = event.data as { prompt: string }

        const urls = await step.run("exctract-urls", async function () {
            return prompt.match(URL_REGEX) ?? []
        }) as string[];

        const scrapedContent = await step.run("scrape-urls", async () => {
            const results = await Promise.all(
                urls.map(async (url) => {
                    const results = await firecrawl.scrape(
                        url,
                        { formats: ["markdown"] },
                    );
                    return results.markdown ?? null
                })
            )
            return results.filter(Boolean).join("\n\n")
        })

        const finalPrompt = scrapedContent
            ? `Content:\n${scrapedContent}\n\nQuestions: ${prompt}`
            : prompt;

        await step.run("generate-text", async () => {
            return await generateText({
                model: google('gemini-3-flash-preview'),
                prompt: finalPrompt
            });
        })
    },
);
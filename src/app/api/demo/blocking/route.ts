import { google } from '@ai-sdk/google';
import { generateText } from "ai"

export const dynamic = 'force-dynamic';

export async function POST() {
    const { output } = await generateText({
        model: google('gemma-3-27b-it'),
        prompt: 'Write a vegetarian lasagna recipe for 4 people.',
        experimental_telemetry: {
            isEnabled: true,
            recordInputs: true,
            recordOutputs: true,
        }
    });

    return Response.json({ response: output })
}
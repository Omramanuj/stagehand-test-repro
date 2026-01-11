import { Stagehand } from "@browserbasehq/stagehand";

export async function GET() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    apiKey: process.env.BROWSERBASE_API_KEY,
    projectId: process.env.BROWSERBASE_PROJECT_ID,
    verbose: 1, 
    model: {
      modelName: "gemini-2.0-flash",
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    },
  });

  try {
    await stagehand.init();
    const page = stagehand.context.pages()[0];

    await page.goto("https://example.com");
    const title = await page.title(); 

    return Response.json({ title });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  } finally {
    console.log("Closing stagehand");
    await stagehand.close(); 
  }
}

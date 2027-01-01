import type { NextApiRequest, NextApiResponse } from "next";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const config = { maxDuration: 60 };

// Resolve the URL to capture. In production use the public domain: Vercel's
// per-deployment VERCEL_URL can sit behind Deployment Protection, which would
// turn the "resume" into a PDF of Vercel's login page.
function resumeUrl(): string {
  const { RESUME_BASE_URL, VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL, PORT } =
    process.env;

  if (RESUME_BASE_URL) return `${RESUME_BASE_URL}/resume`;
  if (VERCEL_ENV === "production" && VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${VERCEL_PROJECT_PRODUCTION_URL}/resume`;
  }
  if (VERCEL_URL) return `https://${VERCEL_URL}/resume`;
  return `http://localhost:${PORT ?? 3000}/resume`;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end("Method Not Allowed");
  }

  let browser;
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();
    // Deliberately do NOT call page.emulateMediaType('screen') — leaving
    // Puppeteer on its default 'print' media type means the .print:hidden
    // download buttons on /resume disappear automatically, with zero
    // print-specific logic duplicated here.
    const response = await page.goto(resumeUrl(), { waitUntil: "networkidle0" });
    // Fail loudly rather than hand out a PDF of an error or login page.
    if (!response?.ok() || !(await page.$("[data-resume]"))) {
      throw new Error(`No resume at ${page.url()} (status ${response?.status()})`);
    }

    const pdf = await page.pdf({
      format: "Letter",
      printBackground: true,
      margin: { top: "0in", bottom: "0in", left: "0in", right: "0in" },
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="darnel-castor-resume.pdf"'
    );
    // Puppeteer returns a Uint8Array, which Next would serialize as JSON.
    res.status(200).send(Buffer.from(pdf));
  } catch (err) {
    console.error("resume.pdf generation failed:", err);
    res.status(500).json({ error: "Failed to generate PDF" });
  } finally {
    await browser?.close();
  }
}
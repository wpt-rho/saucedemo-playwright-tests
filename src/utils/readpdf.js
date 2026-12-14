import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";

/**
 * @param {import("@playwright/test").Download} download
 * @returns {Promise<string>}
 */
export async function readPDFText(download) {
    const buffer = await readFile(await download.path());
    const parser = new PDFParse({ data: buffer });
    try {
        const { text } = await parser.getText();
        return text;
    } finally {
        await parser.destroy();
    }
}
import { toPng } from "html-to-image";

/** Render the StoryCard node to a 1080×1920 PNG data URL. */
export async function renderStoryPng(node: HTMLElement): Promise<string> {
  return toPng(node, {
    pixelRatio: 1,
    width: 1080,
    height: 1920,
    cacheBust: true,
  });
}

/** Download the card as a PNG (the "Download image" button). */
export async function downloadResult(node: HTMLElement, fileName = "my-political-father.png") {
  const dataUrl = await renderStoryPng(node);
  downloadDataUrl(dataUrl, fileName);
}

function downloadDataUrl(dataUrl: string, fileName: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = fileName;
  a.click();
}

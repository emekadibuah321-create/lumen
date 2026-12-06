export type Attachment = { name: string; kind: "image" | "pdf"; data: string };
const MAX = 900_000; // keeps each Firestore message under its 1 MB limit

const readUrl = (f: Blob) => new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsDataURL(f); });

// Photos are shrunk in the browser; PDFs are sent as they are, up to about 650 KB
export async function toAttachment(file: File): Promise<Attachment> {
  if (file.type === "application/pdf") {
    const data = await readUrl(file);
    if (data.length > MAX) throw new Error("That PDF is over 650 KB. Compress it or send photos of the pages instead.");
    return { name: file.name, kind: "pdf", data };
  }
  if (!file.type.startsWith("image/")) throw new Error("Send an image or a PDF.");
  const bmp = await createImageBitmap(file);
  for (const [size, q] of [[1280, 0.7], [1000, 0.6], [800, 0.5]]) {
    const k = Math.min(1, size / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const data = c.toDataURL("image/jpeg", q);
    if (data.length < MAX) return { name: file.name.replace(/\.\w+$/, "") + ".jpg", kind: "image", data };
  }
  throw new Error("That image is too large even after shrinking.");
}

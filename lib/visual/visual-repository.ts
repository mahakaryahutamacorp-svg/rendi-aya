import path from "node:path";
import fs from "node:fs/promises";

export interface VisualAssetRecord {
  publicPath: string;
  mimeType: string;
  subject: string;
  prompt: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const GENERATED_DIR = path.join(PUBLIC_DIR, "generated");
const RECORD_PATH = path.join(DATA_DIR, "visual-asset.json");

async function ensureDirs(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(GENERATED_DIR, { recursive: true });
}

export async function getCurrentVisualAsset(): Promise<VisualAssetRecord | null> {
  try {
    const raw = await fs.readFile(RECORD_PATH, "utf8");
    const parsed = JSON.parse(raw) as VisualAssetRecord;
    if (!parsed?.publicPath) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function saveCurrentVisualAsset(input: {
  bytes: Uint8Array;
  fileExtension: "png" | "jpg" | "webp" | "svg";
  mimeType: string;
  subject: string;
  prompt: string;
}): Promise<VisualAssetRecord> {
  await ensureDirs();

  const fileName = `hero.${input.fileExtension}`;
  const diskPath = path.join(GENERATED_DIR, fileName);
  const publicPath = `/generated/${fileName}`;

  await fs.writeFile(diskPath, input.bytes);

  const record: VisualAssetRecord = {
    publicPath,
    mimeType: input.mimeType,
    subject: input.subject,
    prompt: input.prompt,
    createdAt: new Date().toISOString(),
  };

  await fs.writeFile(RECORD_PATH, JSON.stringify(record, null, 2), "utf8");
  return record;
}

export async function getSecondsSinceLastGeneration(): Promise<number | null> {
  const record = await getCurrentVisualAsset();
  if (!record?.createdAt) return null;
  const last = Date.parse(record.createdAt);
  if (Number.isNaN(last)) return null;
  return (Date.now() - last) / 1000;
}


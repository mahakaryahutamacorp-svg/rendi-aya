export interface VisualPromptConfig {
  basePrompt: string;
  subjectMaxLength: number;
  fallbackSubject: string;
}

export interface BuildVisualPromptInput {
  subject: string;
}

export interface BuildVisualPromptResult {
  subject: string;
  prompt: string;
}

const DEFAULT_BASE_PROMPT =
  "High-end minimalist digital illustration for a modern printing and tech company. Concept: [SUBJECT]. Style: Abstract Tech-Art with deep charcoal, obsidian black, and metallic gold accents. Use clean vector-like precision, sharp lines, and subtle 3D depth. Elements: High-tech circuitry blending with organic ink flow. Lighting: Cinematic soft glow. Technical specs: CMYK color profile optimized, ultra-high resolution 300 DPI, tailored for wide-format digital printing. Elegant, professional, and sophisticated. No text.";

export const VISUAL_PROMPT_CONFIG: VisualPromptConfig = {
  basePrompt: DEFAULT_BASE_PROMPT,
  subjectMaxLength: 80,
  fallbackSubject: "Future of Digital Commerce",
};

export interface VisualSubjectPreset {
  key: "layanan_cetak" | "packaging_box" | "inovasi_digital";
  label: string;
  subject: string;
}

export const VISUAL_SUBJECT_PRESETS: VisualSubjectPreset[] = [
  {
    key: "layanan_cetak",
    label: "Layanan Cetak",
    subject:
      "Isometric 3D render of high-end printing machines with neon gold light trails, futuristic manufacturing vibe.",
  },
  {
    key: "packaging_box",
    label: "Packaging/Box",
    subject:
      "Luxurious matte black packaging mockup with gold foil stamping details, floating in a clean architectural space.",
  },
  {
    key: "inovasi_digital",
    label: "Inovasi Digital",
    subject:
      "A holographic interface representing local SME digitalization, interconnected nodes, luxury tech aesthetic.",
  },
];

export function sanitizeVisualSubject(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, " ");
  const cleaned = trimmed.replace(/[^\p{L}\p{N}\s.,'’"()&:+\-_/]/gu, "");
  return cleaned.slice(0, VISUAL_PROMPT_CONFIG.subjectMaxLength);
}

export function buildVisualPrompt(
  input: BuildVisualPromptInput,
  config: VisualPromptConfig = VISUAL_PROMPT_CONFIG
): BuildVisualPromptResult {
  const subjectCandidate = sanitizeVisualSubject(input.subject);
  const subject = subjectCandidate.length > 0 ? subjectCandidate : config.fallbackSubject;

  const prompt = config.basePrompt.replace("[SUBJECT]", subject);
  return { subject, prompt };
}


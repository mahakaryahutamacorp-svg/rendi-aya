import { getCurrentVisualAsset } from "@/lib/visual/visual-repository";

export interface HeroVisual {
  src: string;
}

export async function getHeroVisual(): Promise<HeroVisual> {
  const record = await getCurrentVisualAsset();
  if (record?.publicPath) return { src: record.publicPath };
  return {
    src: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1920&q=80",
  };
}


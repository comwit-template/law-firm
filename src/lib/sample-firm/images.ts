import type { ImageAsset } from "@/lib/image";

const asset = (name: string, width: number, height: number): ImageAsset => ({
  url: `/firm/${name}.webp`,
  width,
  height,
  thumb: `/firm/${name}-s.webp`,
});
export const wide = (name: string) => asset(name, 1536, 1024);
export const tall = (name: string) => asset(name, 1024, 1536);
export const map = asset("map", 1600, 1000);

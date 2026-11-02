import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lesinhoud staat als .mdx naast de code, zodat een docent een les kan
  // bijwerken zonder React te hoeven schrijven.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const metMDX = createMDX({
  options: {
    // Tabellen en doorhalingen in de lesteksten.
    remarkPlugins: [["remark-gfm"]],
  },
});

export default metMDX(nextConfig);

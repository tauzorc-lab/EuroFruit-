import type { Config } from "@react-router/dev/config";

const basePath = process.env.BASE_PATH || "/";

export default {
  // Static SPA + prerender for GitHub Pages hosting
  ssr: false,
  basename: basePath,
  prerender: ["/"],
} satisfies Config;

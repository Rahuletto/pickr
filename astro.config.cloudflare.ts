// Additive Cloudflare Workers config. The original astro.config.ts (Vercel) is untouched;
// this file is selected with `astro build --config astro.config.cloudflare.ts`.
// Note: no `defineConfig()` wrapper here — its generic locale inference fails when the
// Vercel config is spread in (astro check reports i18n.defaultLocale as `string` vs `never`).
// A plain object export is equivalent: `defineConfig` is an identity function.
import cloudflare from "@astrojs/cloudflare";
import baseConfig from "./astro.config";

export default {
  ...baseConfig,
  adapter: cloudflare({ imageService: "passthrough" }),
  // Static sites need no session store; prevents an auto-provisioned KV binding.
  session: false,
};

import { defineConfig } from "@rsbuild/core";
import { pluginSvelte } from "@rsbuild/plugin-svelte";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginSvelte()],
  html: {
    template: "./public/index.html",
  },
  // ==========
  output: {
    sourceMap: true,
    filename: {
      js: '[name].js',
      css: '[name].css'
    }
  },
  // ==========
});

// @astrojs/tailwind は Astro 6 以降非対応のため、PostCSS 経由で Tailwind CSS v3 を読み込む
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

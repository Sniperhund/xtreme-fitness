import { fileURLToPath } from "node:url"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	modules: [
		"@nuxtjs/tailwindcss",
		"@nuxt/fonts",
		"@nuxt/image",
		"@nuxt/icon",
		"nuxt-swiper",
	],
	alias: {
		styles: fileURLToPath(new URL("./app/styles/", import.meta.url)),
	},
	runtimeConfig: {
		public: {
			apiBase: process.env.NUXT_PUBLIC_BACKEND || "http://localhost:3042",
		},
	},
})


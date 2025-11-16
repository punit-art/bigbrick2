/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
const config = {
	useTabs: true,
	singleQuote: false,
	semi: false,
	printWidth: 100,
	plugins: ["@prettier/plugin-oxc", "prettier-plugin-tailwindcss"],
}

export default config

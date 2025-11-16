import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import perfectionist from "eslint-plugin-perfectionist"
import { defineConfig, globalIgnores } from "eslint/config"

const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,
	{
		plugins: { perfectionist },
		rules: {
			"perfectionist/sort-imports": ["error", { type: "natural" }],
		},
	},
	// Override default ignores of eslint-config-next.
	globalIgnores([
		// Default ignores of eslint-config-next:
		".next/**",
		"out/**",
		"build/**",
		"next-env.d.ts",
	]),
])

export default eslintConfig

import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // A lógica da rota de contato (CSRF, rate limit, nodemailer) fica como está; os `any` dela viram aviso.
    files: ["app/api/contact/route.ts"],
    rules: { "@typescript-eslint/no-explicit-any": "warn" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

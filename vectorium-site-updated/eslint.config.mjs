import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypeScript,
  {
    ignores: [
      ".next/**",
      "next-env.d.ts",
      "out/**",
      "build/**",
      "dist/**",
      "node_modules/**"
    ]
  }
];

export default eslintConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: [
      "call-string",
      "elseif",
      "new-global",
      "color-module-compat",
      "slash-div",
      "bogus-combinators",
      "strict-unary",
      "function-units",
      "duplicate-var-flags",
      "null-alpha",
      "abs-percent",
      "fs-importer-cwd",
      "feature-exists",
      "color-4-api",
      "color-functions",
      "legacy-js-api",
      "import",
      "global-builtin",
      "compile-string-relative-url",
      "misplaced-rest",
      "with-private",
      "if-function",
    ],
  },
};

export default nextConfig;

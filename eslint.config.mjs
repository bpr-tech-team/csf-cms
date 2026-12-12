import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";

const eslintConfig = [
    ...nextVitals,
    ...nextTypescript,
    {
        rules: {
            "@typescript-eslint/ban-ts-comment": "warn",
            "@typescript-eslint/no-empty-object-type": "warn",
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    vars: "all",
                    args: "after-used",
                    ignoreRestSiblings: false,
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    destructuredArrayIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^(_|ignore)",
                },
            ],
        },
    },
    {
        files: ["src/**/*.{ts,tsx}"],
        ignores: ["src/utilities/dataCache.ts", "src/**/*.spec.{ts,tsx}"],
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    paths: [
                        {
                            name: "next/cache",
                            importNames: ["unstable_cache"],
                            message:
                                "Use cacheData from @/utilities/dataCache: it scopes keys to the deployment.",
                        },
                    ],
                },
            ],
        },
    },
    prettierConfig,
    {
        ignores: [
            ".next/",
            "src/payload-types.ts",
            "src/payload-generated-schema.ts",
        ],
    },
];

export default eslintConfig;

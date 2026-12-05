import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        include: ["src/client-service/sync-http.spec.ts"],
    },
});

// Fails the build when code split with next/dynamic carries its own stylesheet.
// Such a stylesheet is added to the page as a separate render-blocking request,
// which delays the first paint. Import the styles next to the dynamic() call
// instead, so they stay in the route stylesheet.
import { readFileSync } from "node:fs";
import path from "node:path";

const manifestPath = path.resolve(".next/react-loadable-manifest.json");

let manifest;
try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch (error) {
    console.error(`Could not read ${manifestPath}. Run next build first.`);
    console.error(error);
    process.exit(1);
}

const offenders = Object.entries(manifest)
    .filter(([request]) => !request.includes("node_modules"))
    .map(([request, { files = [] }]) => ({
        request,
        stylesheets: files.filter((file) => file.endsWith(".css")),
    }))
    .filter(({ stylesheets }) => stylesheets.length > 0);

if (offenders.length > 0) {
    console.error(
        "These dynamic imports load their own stylesheets, which block the first paint.",
    );
    console.error(
        "Import their styles next to the dynamic() call so they stay in the route stylesheet:",
    );
    for (const { request, stylesheets } of offenders) {
        console.error(`  ${request}: ${stylesheets.join(", ")}`);
    }
    process.exit(1);
}

console.log("Dynamic imports load no separate stylesheets.");

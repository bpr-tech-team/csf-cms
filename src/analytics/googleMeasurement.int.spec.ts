import { describe, expect, it } from "vitest";

import { resolveGoogleMeasurementConfig } from "./googleMeasurement";

const config = { containerId: "GTM-TEST123", measurementId: "G-TEST456" };
const resolve = (
    hostname: string,
    containerId = config.containerId,
    measurementId = config.measurementId,
) => resolveGoogleMeasurementConfig(hostname, containerId, measurementId);

describe("Google measurement config", () => {
    it("runs only on the public hostnames", () => {
        for (const host of ["csf.cz", "www.csf.cz"])
            expect(resolve(host)).toEqual(config);
        for (const host of [
            "localhost",
            "csf-cms.vercel.app",
            "evilcsf.cz",
            "www.csf.cz.example.com",
        ])
            expect(resolve(host)).toBeUndefined();
    });

    it("requires both IDs in their format", () => {
        for (const id of ["", "G-TEST456", "GTM-<script>"])
            expect(resolve("csf.cz", id)).toBeUndefined();
        for (const id of ["", "GTM-TEST123", "G-<script>"])
            expect(resolve("csf.cz", config.containerId, id)).toBeUndefined();
    });
});

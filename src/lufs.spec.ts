import { describe, expect, test } from "bun:test";
import { getLufs } from "./lufs";
import { join } from 'node:path';

const shuttleVideo = join(__dirname, '..', 'fixtures', 'shuttle.mkv');

describe("LUFS Calculation", () => {
    test("should return a valid LUFS report", async () => {
        const lufs = await getLufs(shuttleVideo);
        console.log(lufs)
        
        // Check the top-level structure
        expect(lufs).toHaveProperty('integratedLoudness');
        expect(lufs).toHaveProperty('loudnessRange');

        // Check properties in integrated loudness
        expect(lufs).toHaveProperty('integratedLoudness.integrated', -18.7);
        expect(lufs).toHaveProperty('integratedLoudness.threshold', -29.3);

        // Check properties in loudness range
        expect(lufs).toHaveProperty('loudnessRange.LRA', 13.8);
        expect(lufs).toHaveProperty('loudnessRange.threshold', -39.2);
        expect(lufs).toHaveProperty('loudnessRange.low', -26.8);
        expect(lufs).toHaveProperty('loudnessRange.high', -13.0);
    });
});

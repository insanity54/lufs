

// #!/bin/bash
// set -euo pipefail

// # USAGE: ./getlufs.sh twitch.tv/nihmune

// URL="${1:-}"

// if [[ -z "$URL" ]]; then
//   echo "ERROR: No URL provided."
//   echo "Usage: $0 <stream-url>"
//   exit 1
// fi

// TMPFILE="$(mktemp).ts"

// echo "Downloading stream..."
// streamlink --force --output "$TMPFILE" --stream-segmented-duration 00:01:00 "$URL" worst
// #yt-dlp --force-overwrite -o "$TMPFILE" --downloader-args="-ss 00:00:31 -to 00:01:30" "$URL" # we dont use this because yt-dlp on twitch has an audio issue https://github.com/yt-dlp/yt-dlp/issues/4280
// #ffplay "$TMPFILE"

// echo "Analyzing LUFS..."
// ffmpeg -hide_banner -loglevel info -i "$TMPFILE" \
//   -af ebur128=framelog=verbose -f null - 2>&1 | tee /tmp/lufs.log

// echo ""
// echo "Done!"

import { spawn } from "bun"


interface LUFSReport {
    integratedLoudness: {
        integrated: number;
        threshold: number;
    };
    loudnessRange: {
        LRA: number;
        threshold: number;
        low: number;
        high: number;
    };
}




export function parseLufsReport(report: string): LUFSReport {
    const thresholds = report.match(/Threshold:\s*(-?\d+\.\d+)\s*LUFS/g);
    const integratedLoudnessMatch = report.match(/Integrated loudness:\s*I:\s*(-?\d+\.\d+)\s*LUFS/);
    
    // Accessing the numerical part of the matched thresholds correctly
    const integratedThresholdMatch = thresholds?.[0]?.match(/-?\d+\.\d+/)?.[0];
    const loudnessRangeMatch = report.match(/LRA:\s*(-?\d+\.\d+)\s*LU/);
    const lraThresholdMatch = thresholds?.[1]?.match(/-?\d+\.\d+/)?.[0];
    const lraLowMatch = report.match(/LRA low:\s*(-?\d+\.\d+)\s*LUFS/);
    const lraHighMatch = report.match(/LRA high:\s*(-?\d+\.\d+)\s*LUFS/);

    
    return {
        integratedLoudness: {
            integrated: integratedLoudnessMatch && integratedLoudnessMatch[1] ? parseFloat(integratedLoudnessMatch[1]) : 0,
            threshold: integratedThresholdMatch && integratedThresholdMatch ? parseFloat(integratedThresholdMatch) : 0,
        },
        loudnessRange: {
            LRA: loudnessRangeMatch && loudnessRangeMatch[1] ? parseFloat(loudnessRangeMatch[1]) : 0,
            threshold: lraThresholdMatch && lraThresholdMatch ? parseFloat(lraThresholdMatch) : 0,
            low: lraLowMatch && lraLowMatch[1] ? parseFloat(lraLowMatch[1]) : 0,
            high: lraHighMatch && lraHighMatch[1] ? parseFloat(lraHighMatch[1]) : 0,
        },
    };
}




export async function getLufs(file: string): Promise<string> {
    const proc = spawn({
        cmd: [
            'ffmpeg',
            '-hide_banner',
            '-loglevel', 'info',
            '-i', file,
            '-af', 'ebur128=framelog=verbose',
            '-f', 'null',
            '-'
        ],
        stdout: 'pipe',
        stderr: 'pipe' // Capture stderr to get log output
    });

    // let report: string = '';

    
    // for await (const chunk of proc.stdout) {
        
    //     report += chunk.toString(); // Accumulate output from stdout
    // }

    const stderrOutput = await proc.stderr.text(); // Get stderr output
    if (stderrOutput) {
        // it's actually normal to output data on stderr so we dont need to log it
        // console.error(stderrOutput); // Log any FFmpeg errors or warnings
    }
    // console.log('report (raw) =', stderrOutput)

    // Parse the report to extract LUFS information
    const lufsData = parseLufsReport(stderrOutput); // Implement this function to parse the report

    return JSON.stringify(lufsData);
}
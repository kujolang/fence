# Fence · Catch an agent’s shortcut before merge

[Watch](Fence.mp4) · [Transcript](transcript.txt) · [Captions](captions.srt) · [Try Fence](../../../README.md)

A sample agent patch displays the right cart label. It also imports that label directly from the database layer. The team's architecture rules forbid that dependency. Fence gives the reviewer a file, line and rule to cite in the pull request.

## Replay the review

Run `node measure.mjs` here with Node 26 and Kujo 1.11.0. Compare the output with [proof.json](proof.json). We used Fence 1.1.1 at 58f0bc5.

The script creates a temporary three-file TypeScript project and initializes the default layered contract. Node checks that the exported title equals “Cart”. Fence checks the imports. The first check reports one violation at `src/ui/Cart.ts:1` and exits 1. The script switches the import to the domain layer. The label stays the same and Fence reports zero violations with exit 0. The temporary project is removed on exit.

The film uses an illustrative patch with two modules that export the same label. The gate represents the team's dependency rule. Fence uses best-effort static import detection. A team can require a passing check in CI. Reviewers decide whether to merge.

## Production

The striped Bloodshot gate closes as a dependency approaches the database layer. The compositor follows that import through Fence's report, a one-line diff and the second check. The [dither hero](https://kujolang.ai/assets/images/ecosystem/fence-architecture-boundary.webp), K and Departure Mono come from the Kujo site.

With Node 26 and FFmpeg installed, run `npm ci` and `bash render.sh preview` for stills. To rebuild gate.mp4 and gate.flac, set BLOODSHOT to an isolated configured Bloodshot checkout at a08a238 and run `bash bloodshot.sh`.

The mix lowers an original Sound instrumental under eight ElevenLabs v4 Siren cues. Run `node narrate.mjs --plan` to check for local takes. Generating new takes requires authorization and credits. Copy script.json to voice.json and run `node narrate.mjs --allow-tts` only for approved generation. With takes available, run `bash render.sh` for the master and `node check.mjs` to verify the demo, export and embedded captions.

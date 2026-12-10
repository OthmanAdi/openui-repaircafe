# Common Room · Repair Café Bench Board

Assign the five intake tags to staffed workstations at a fictional repair day. Select a job and click a compatible bench, or drag its tag. Each station includes one volunteer, a dedicated kit and one simultaneous work slot. Two solder jobs compete for Arun's extraction bench. Rain closes two courtyard tables. Opening the relief station brings Tess, another iron and a second extractor. Issue the five printed tickets after making changes.

## Run

Use Node 22.12+ or 24+. Run `npm ci` and `npm run dev`. Run `npm run build` to produce the static relative-path site in `dist/`. Run `npm test` for allocation and closure checks. After building, `npm run test:browser` runs Edge against the production output, checks drag and click interactions, print styling and mobile width, and writes screenshots in `proof/`. Set BROWSER_CHANNEL to chrome to use installed Chrome.

## Rules and provenance

Intake order breaks ties. Each unpinned tag takes the earliest eligible staffed station, with roster order breaking station ties. Manual assignments stay pinned while their station is available and compatible. When a closed station reopens its previous manual pin applies again. Printed tickets include the volunteer, equipment, desk and call time.

Two recorded Ollama qwen2.5:3b programs for dry or wet conditions live in `captures/`, each with the actual response, model, date and request. The installed `@openuidev/react-lang` Renderer interprets the selected program for every ticket, including the preview. The model picks a registered ticket component and heading and orders its fields. Both recordings selected the same field order. Deterministic station and capacity rules supply the actual assignments. The static demo uses no visitor API key or live inference. Run `npm run capture` against Ollama on localhost port 11434 to reproduce generation; CAPTURE_MODEL selects an alternate installed model.

All people, jobs and times are fictional. Intake item drawings are original vector icons. DM Serif Text is self-hosted from its font package under the SIL Open Font License.

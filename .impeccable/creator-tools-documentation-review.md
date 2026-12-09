# Creator tools — documentation review

Reviewed on 9 December 2026 as an ordinary extension of the established creation experience. The `/ferramentas` surface brief authorizes a task-focused Operate workspace using the existing 1M paper, ink, cobalt and yellow world; it does not authorize a new global identity.

## Boundary and incumbent system

`DESIGN.md` and `.impeccable/design.json` remain unchanged, byte for byte. No token, component preview, sidecar or global stylesheet was regenerated. The canonical files still describe the homepage. The tool surface's explicit local brief is the authority for its adaptation; it does not broaden the homepage system to other operational routes or the saved cream/lime example.

Preservation hashes (SHA-256):

- `DESIGN.md`: `6BF89F2636A9EC577C7525173793F5A8A68CF0534EC5A7BAA31C3CA2E0981B66`
- `.impeccable/design.json`: `DABFC86189401293FD19C3AE6B2020E5CCB3D48A07F85941058F27D13E0D0D65`

## Comparison with the shipped source

| Area | Incumbent | Extension observed in source |
| --- | --- | --- |
| Palette | Cool paper `#f6f7fb`, ink `#161b26`, cobalt `#2544d8`, yellow `#ffe24b` | The same four values are scoped to `.studio`; white form surfaces and restrained neutral rules support reading. Success, error and recording-stop colors communicate local states. |
| Type | Archivo headings and Inter reading/controls | Archivo is loaded on the tool route for the mark and page heading. The heading uses fixed breakpoint sizes of 34/30/28px; section headings, fields and reading copy use Inter. This denser operational hierarchy is local. |
| Structure | Broad photographic homepage, flat fields and ruled rows | A 250px sidebar and flexible work area, with form/output pairs and a real checklist. Fine rules remain the main divider; white 12px panels hold plans and editable output. No new decorative photography or scroll sequence appears. |
| Controls | Rounded 8px actions, cobalt/white, SVG arrows, orange focus | Local form fields and actions retain the 8px language; 46px primary controls suit repeated tasks. Focus is a 3px orange outline with a 3px offset, and keyboard focus is also supplied for native disclosures and the reading area. |
| Homepage integration | Montage, real full-width map second, existing community field | The same composition remains. Permanent-purchase language now appears in the introduction, map heading, sales row, FAQ and metadata. A paper section after the map adds three ruled links into the tools; existing actions and icon language are reused. Navigation wraps at intermediate widths. |

## Local Operate behavior

- Seven views belong to one workspace: plan, ideas, script, rehearsal/recording, review, manual comparisons and a message for a brand. The current view is exposed with `aria-current="step"`; changing view focuses its heading and, below 850px, brings that heading into view. The route accepts a validated initial `etapa` query; internal view changes remain local state.
- At 1180px the sidebar narrows and content pairs stack. Below 850px the sidebar becomes a horizontal, scrollable navigation strip; pairs return where space permits, then stack below 700px. The form precedes the plan in document order. At 380px paired fields also stack. This is a tool-specific layout, not a replacement homepage grid.
- Labels remain visible above inputs. Required script fields use native constraints and a plain-language guard; output is directly editable. Empty states explain the next action. Results are entered by the person, reject impossible counts, and compare only the same network and elapsed period. The comparison text presents a clue for another attempt rather than a causal or reach claim.
- The workspace fieldset stays disabled until browser drafts have been read. Saving is debounced in local storage. Native `details` keeps backup help secondary; validated import confirms replacement, invalid data does not overwrite the current draft, and unreadable existing data can be downloaded for recovery. Copy/export feedback uses polite status text; metric and recorder errors use alerts.
- The reader offers start/pause, return to the beginning, speed and text-size controls. Camera and microphone access begins only after an explicit action. The visible preview is mirrored; the text overlay is not included in the recording. A three-minute limit, local playback/download, permission-denial fallback and stream cleanup on view exit/unmount are implemented. The recording stays in memory in the tab; it is separate from draft backups.
- Script and brand-message models use the person's supplied information. Copying a request for an external AI is an optional native disclosure; no AI execution, social connection, automatic posting or message sending is claimed. Existing community, calendar and profile routes remain linked. Privacy copy explains browser-only drafts and recordings.

## Evidence and verification status

Read `PRODUCT.md`, both surface briefs, the seven-video research/decision record, `DESIGN.md`, the sidecar narrative/breakpoints, root styles, the homepage diff, the complete tool stylesheet, route, workspace, recorder and domain engine/resources. The research record is evidence of implementation decisions; this documentation pass did not independently rewatch the seven videos or repeat its external research.

The final 24 PNGs replace the preliminary capture set. This pass independently reopened `desktop-plan.png`, `mobile-plan.png` and `mobile-comparison.png`: both plans now show the collapsed native backup disclosure, and the mobile comparison uses the revised plain-language explanation with its caution about other influences. The shared palette, contained controls and stacked mobile reading path remain consistent. The root review opened the complete final set; the documentation pass sampled these three final captures after its earlier broader sample.

Independently read the final `.impeccable/review/creator-studio/checks.json`. Desktop and mobile both record the complete idea/script, clipboard, persistence, backup/import, reader, recording/download, camera cleanup, review, metric validation/comparison, CSV and brand-message flows with empty page-error arrays. Tablet, intermediate, wide and reduced-mobile responsive-plan entries also have empty error arrays. Camera denial, corrupt-draft preservation and storage-quota failure each explicitly report `passed: true`.

Root validation reports that `npm run build`, the explicit typecheck and four domain tests passed after the correction batch. It also reports that ffprobe confirmed audio and video tracks in the downloaded recordings. Camera/recording checks used headless Chromium with a fake camera and microphone; these results establish that automated browser path, not physical-device or cross-browser validation. This documentation pass reviewed the final manifest and sampled captures without rerunning those suites. A separate finish reviewer is responsible for the final verdict.

## Not canonized

The studio's Inter section headings, local form/state colors, sidebar, fixed heading ramp and recorder panel remain source-local adaptations. Idea-format metadata now follows each `h3` as supporting text, displayed as a 12px block with an 8px vertical margin. It is not established as a reusable heading-label rule. The homepage's existing prohibition on new labels above headings remains in force.

Pre-existing documentation drift remains: the sidecar narrative still describes one photographic scroll/tilt sequence while `DESIGN.md` also records the later decorative map reveal; its homepage previews also predate the new tool link. Neither discrepancy was repaired or used to rewrite the incumbent system. No global design cleanup or UI change was made during this review.

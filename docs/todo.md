# Mines of Idle Doomath — UX, Improvements & New Features Plan

Legend: [ ] not started, [o] in progress, [-] blocked [x] completed

Only work on continuous tasks after other tasks are completed

- [ ] 1.0.28 release — **staged; remaining: device smoke test + console submission** (2026-10-06). Bumped to 1.0.28/vc 28 (`c1aefcc`); first build with R8 OPTIMIZATION (proguard-android-optimize.txt + android.r8.optimizedResourceShrinking=true, owned by plugins/withAndroidReleaseHygiene — `f63d031`; unit tests green 2026-10-06) → AAB 72.4M → 34.6M, verified BUILD SUCCESSFUL. Uploaded (sha256 `61e66dd8…`), release "1.0.28" **live on the internal track**, **staged on production** (not submitted for review — the CLI can't; console → Send for review comes last). Full R8 optimization had never run in this project, so smoke-test on a real device via the internal test link before submitting: startup, a full session, a rewarded interstitial (AGENTS.md gotchas). Expect the two third-party Play advisories (edge-to-edge deprecated Window color APIs from RN/material; Fresco BitmapFactory) to persist — re-check at the next Expo SDK upgrade
- [x] Add the quest-log line (daily quests + weekly contract) to the Play en-US listing — 2026-10-05, staged alongside the 1.0.27 production release so listing + build go out in the same review submission (the 2026-10-05 refresh listed only production-live features; the quest log is the 1.0.27 headline)
- [x] Move resources (minerals, gems, etc.) to same bar as depth
- [x] Add notes showing rewards for daily/weekly tasks
- [x] Instead of "?" replace with the input field with "?" placeholder text
- [x] Remove "hold to mine" text
- [x] Move upgrades to same bar as depth (far right)
- [x] Move save button inside menu (same row as close but on far left
- [x] Upgrades modal should show up above keypad and equations
- [x] Show equations on top left when in landscape mode
- [x] Answer field inside the equation box (in-line, smaller, in the '?'s place)
- [x] Separate hint button from the answer field
- [x] Remove excess padding/margin from the equation box
- [x] Landscape: equation must not cover the depth bar
- [x] Move mineral/gem counts to the top right, right aligned, under upgrades, outside the bar
- [x] Improve resource (mineral/gem) visibility in the wallet box (brighter bold amounts, backed box)
- [x] Right padding in the wallet box so the numbers do not crowd the box edge
- [x] Align the equation plate and the wallet box in landscape (same top edge; plate at the bar's left edge, wallet at the right corner)
- [x] Cap the "max constant value" setting at a reasonable range (3–99; clamped on input, on load of old saves, and on update)

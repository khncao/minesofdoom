import {
  withAndroidStyles,
  withAppBuildGradle,
  withGradleProperties,
} from "@expo/config-plugins";

/**
 * Android release hygiene. Re-applies the Play Console fixes on every
 * `expo prebuild` (prebuild wipes `android/`) — same pattern as
 * `withDebugSigning`. Idempotent: re-patching an already-patched file
 * is a no-op (fixed-point tests in `plugins/__test__/`).
 *
 * (a) **"Fix DEX code optimization" (Play, raised on 1.0.16):**
 *     obfuscation was 1% because R8 was off. `android.enableMinifyInReleaseBuilds`
 *     and `android.enableShrinkResourcesInReleaseBuilds` are read via
 *     `findProperty(...)` in the template `android/app/build.gradle`;
 *     nothing set them, so `minifyEnabled` defaulted to false. We set
 *     BOTH in gradle.properties.
 * (b) **"Your app uses deprecated APIs or parameters for edge-to-edge"
 *     (Play, raised on 1.0.16):** the generated `AppTheme` still declared
 *     `android:statusBarColor` and `android:navigationBarColor`. Both were
 *     deprecated in API 35 and are no-ops under enforced edge-to-edge
 *     (`edgeToEdgeEnabled=true` is already in gradle.properties), and
 *     Play flags them. We strip the two items from `res/values/styles.xml`.
 * (c) **"Improve your app's memory and performance with R8 optimization"
 *     (Play, raised on 1.0.27):** minification was on, but the issue has
 *     two bullets, each a separate switch:
 *     1. **"Optimization isn't enabled."** The template points
 *        `proguardFiles` at `proguard-android.txt`, whose first rule is
 *        `-dontoptimize`. We switch it to `proguard-android-optimize.txt`
 *        — the SDK default that enables R8's code optimizations (AGP 9
 *        drops the non-optimize file entirely).
 *     2. **"Optimized resource shrinking isn't enabled."** On AGP 8.12
 *        (this project's AGP) the optimized shrinking mode — resource
 *        shrinking integrated into R8's code reference graph — is gated
 *        behind `android.r8.optimizedResourceShrinking=true` (default-on
 *        only in AGP 9+; the issue's third bullet, "upgrade AGP to 9.0",
 *        is only the alternative to setting this flag).
 *
 *  withDebugSigning runs FIRST in prebuild (app.config.ts) and rewrites
 *  `buildTypes {}` wholesale from a template that already carries the
 *  optimize proguard file (kept in sync with `modifyBuildGradle` below —
 *  see the note on BUILDTYPES_BLOCK in withDebugSigning.js). So in the
 *  normal prebuild flow the build.gradle patch is a no-op; it is the
 *  safety net for a pristine template and must stay a fixed point of
 *  both plugins' transforms.
 */

/** gradle.properties entries, in order. All three are `=true`. */
const RELEASE_PROPERTIES = [
  ["android.enableMinifyInReleaseBuilds", "R8 minification in release builds"],
  [
    "android.enableShrinkResourcesInReleaseBuilds",
    "resource shrinking in release builds",
  ],
  [
    "android.r8.optimizedResourceShrinking",
    "optimized resource shrinking (AGP 8.12 flag; default in AGP 9+)",
  ],
];

/**
 * The two AppTheme items Play flags as "deprecated APIs or parameters for
 * edge-to-edge": both were deprecated in API 35 and are no-ops once
 * edge-to-edge is enforced (`edgeToEdgeEnabled=true` is already set in
 * gradle.properties, and the app draws its own insets from
 * `useSafeAreaInsets`).
 */
const DEPRECATED_BAR_COLOR_ITEMS = [
  "android:statusBarColor",
  "android:navigationBarColor",
];

/** The SDK proguard defaults. The plain one disables optimization. */
export const LEGACY_PROGUARD_FILE = "proguard-android.txt";
export const OPTIMIZE_PROGUARD_FILE = "proguard-android-optimize.txt";

/** True when the property is already present (with any value). */
function hasProperty(text, key) {
  return new RegExp(`^\\s*${key}\\s*=`, "m").test(text);
}

/**
 * Pure: append the release-hygiene properties to gradle.properties if
 * any are missing. Idempotent — a file that already carries all of them
 * (commented or bare, any values) is returned unchanged.
 */
export function addReleaseProperties(text) {
  const missing = RELEASE_PROPERTIES.filter(([key]) => !hasProperty(text, key));
  if (missing.length === 0) return text;
  const block = [
    "",
    "// Added by plugins/withAndroidReleaseHygiene.js — Play Console: R8",
    "// minification + (optimized) resource shrinking in release builds.",
    ...missing.map(([key, why]) => `${key}=true  # ${why}`),
    "",
  ].join("\n");
  return text + block;
}

/**
 * Pure: point the release buildType's proguardFiles at the SDK
 * OPTIMIZE default (`proguard-android.txt` carries `-dontoptimize`, so
 * minify+shrink ran but R8's optimizations were off — Play's "R8
 * optimization" issue). Idempotent; a no-op when the file already uses
 * the optimize default or contains neither name (a future template
 * change must not break prebuild, so no throw here).
 */
export function modifyBuildGradle(src) {
  if (src.includes(OPTIMIZE_PROGUARD_FILE)) return src;
  const legacy = `"${LEGACY_PROGUARD_FILE}"`;
  if (!src.includes(legacy)) return src;
  return src.replace(legacy, `"${OPTIMIZE_PROGUARD_FILE}"`);
}

export default function withAndroidReleaseHygiene(config) {
  // gradle.properties — NOT app/build.gradle: the flags are read via
  // findProperty() in the template, so they belong in the properties
  // file.
  config = withGradleProperties(config, (cfg) => {
    const items = cfg.modResults;
    for (const [key] of RELEASE_PROPERTIES) {
      if (items.some((i) => i.type === "property" && i.key === key)) continue;
      items.push({ type: "property", key, value: "true" });
    }
    return cfg;
  });

  // app/build.gradle — swap in the optimize proguard default. Runs
  // AFTER withDebugSigning's wholesale buildTypes{} rewrite, so it sees
  // that template's text (which already carries the optimize file — the
  // swap is then a no-op; see the module note).
  config = withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== "groovy") {
      throw new Error(
        "withAndroidReleaseHygiene: expected android/app/build.gradle (groovy), got " +
          cfg.modResults.language,
      );
    }
    cfg.modResults.contents = modifyBuildGradle(cfg.modResults.contents);
    return cfg;
  });

  // AppTheme: drop the two deprecated edge-to-edge color items. This has
  // to go through withAndroidStyles (not a withDangerousMod file write):
  // the android mods run BEFORE Expo finishes writing the generated res
  // files, so a manual write is silently overwritten — verified, the items
  // came straight back. withAndroidStyles runs in the right phase.
  config = withAndroidStyles(config, (cfg) => {
    // modResults is the whole parsed styles.xml; each style is a group with
    // an `items` array. Drop the deprecated bar-color items wherever they
    // appear rather than assuming they sit on AppTheme.
    // xml2js nests the document under <resources>, but handle the bare
    // shape too so the transform does not silently no-op if that changes.
    const styles =
      cfg.modResults?.resources?.style ??
      cfg.modResults?.style ??
      [];
    for (const style of styles) {
      if (!Array.isArray(style?.item)) continue;
      style.item = style.item.filter(
        (entry) => !DEPRECATED_BAR_COLOR_ITEMS.includes(entry?.$?.["name"]),
      );
    }
    return cfg;
  });

  return config;
}

export { RELEASE_PROPERTIES, DEPRECATED_BAR_COLOR_ITEMS };

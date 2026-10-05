const fs = require("fs");
const path = require("path");
const {
  addReleaseProperties,
  modifyBuildGradle,
  OPTIMIZE_PROGUARD_FILE,
  LEGACY_PROGUARD_FILE,
} = require("../withAndroidReleaseHygiene");

// The release buildType region as `expo prebuild` generates it from the
// SDK 57 template BEFORE withAndroidReleaseHygiene runs but AFTER
// withDebugSigning (the committed block, sans the R8 comment — the
// template this transform must handle as its safety net).
const PRISTINE = [
  "android {",
  "    signingConfigs {",
  "        debug {",
  "            storeFile file('debug.keystore')",
  "        }",
  "    }",
  "    buildTypes {",
  "        debug {",
  "            signingConfig signingConfigs.debug",
  "        }",
  "        release {",
  "            signingConfig signingConfigs.debug",
  "            def enableShrinkResources = findProperty('android.enableShrinkResourcesInReleaseBuilds') ?: 'false'",
  "            shrinkResources enableShrinkResources.toBoolean()",
  "            minifyEnabled enableMinifyInReleaseBuilds",
  `            proguardFiles getDefaultProguardFile("${LEGACY_PROGUARD_FILE}"), "proguard-rules.pro"`,
  "            def enablePngCrunchInRelease = findProperty('android.enablePngCrunchInReleaseBuilds') ?: 'true'",
  "            crunchPngs enablePngCrunchInRelease.toBoolean()",
  "        }",
  "    }",
  "}",
].join("\n");

// A gradle.properties close enough to the real one to test the property
// transform against (the committed file is tested separately below).
const PROPS = [
  "org.gradle.jvmargs=-Xmx2048m",
  "android.useAndroidX=true",
  "newArchEnabled=true",
  "hermesEnabled=true",
].join("\n");

describe("withAndroidReleaseHygiene.modifyBuildGradle", () => {
  test("swaps the release proguardFiles to the optimize SDK default", () => {
    const out = modifyBuildGradle(PRISTINE);
    expect(out).toContain(
      `proguardFiles getDefaultProguardFile("${OPTIMIZE_PROGUARD_FILE}"), "proguard-rules.pro"`,
    );
    expect(out).not.toContain(`"${LEGACY_PROGUARD_FILE}"`);
    // Exactly the proguardFiles line changed — nothing else.
    expect(out).toBe(
      PRISTINE.replace(`"${LEGACY_PROGUARD_FILE}"`, `"${OPTIMIZE_PROGUARD_FILE}"`),
    );
  });

  test("is idempotent (second run is a no-op)", () => {
    const once = modifyBuildGradle(PRISTINE);
    expect(modifyBuildGradle(once)).toBe(once);
  });

  test("is a no-op when neither proguard default is present", () => {
    // A future template that stops using the SDK defaults must not break
    // prebuild — the transform silently leaves the file alone.
    const src = 'proguardFiles "proguard-rules.pro"';
    expect(modifyBuildGradle(src)).toBe(src);
  });

  test("prefers the optimize file when both names occur", () => {
    // Defensive: if a file ever mentions both (e.g. a comment quoting the
    // legacy name), the swap must not re-introduce the legacy default.
    const src =
      "// legacy: " + LEGACY_PROGUARD_FILE + "\n" +
      `proguardFiles getDefaultProguardFile("${OPTIMIZE_PROGUARD_FILE}"), "proguard-rules.pro"`;
    expect(modifyBuildGradle(src)).toBe(src);
  });

  test("is a no-op on withDebugSigning's template (prebuild order)", () => {
    // Real prebuild: withDebugSigning runs FIRST and rewrites buildTypes{}
    // from a template that already carries the optimize file — so this
    // transform must see its output and do nothing, leaving a fixed point
    // of BOTH plugins.
    const { modifyBuildGradle: withDebugSigning } = require("../withDebugSigning");
    const withReact = [
      "react {",
      '    // debuggableVariants = ["liteDebug", "prodDebug"]',
      "",
      "    autolinkLibrariesWithApp()",
      "}",
      "",
    ].join("\n") + PRISTINE;
    const afterSigning = withDebugSigning(withReact);
    expect(afterSigning).toContain(OPTIMIZE_PROGUARD_FILE);
    const out = modifyBuildGradle(afterSigning);
    expect(out).toBe(afterSigning);
    expect(withDebugSigning(out)).toBe(out);
  });

  test("is a fixed point on the committed android/app/build.gradle (no git churn)", () => {
    const file = path.join(__dirname, "..", "..", "android", "app", "build.gradle");
    const src = fs.readFileSync(file, "utf8");
    expect(modifyBuildGradle(src)).toBe(src);
  });
});

describe("withAndroidReleaseHygiene.addReleaseProperties", () => {
  test("appends the three release properties when missing", () => {
    const out = addReleaseProperties(PROPS);
    expect(out).toContain("android.enableMinifyInReleaseBuilds=true");
    expect(out).toContain("android.enableShrinkResourcesInReleaseBuilds=true");
    expect(out).toContain("android.r8.optimizedResourceShrinking=true");
    expect(out.startsWith(PROPS)).toBe(true); // only appends
  });

  test("is idempotent (second run is a no-op)", () => {
    const once = addReleaseProperties(PROPS);
    expect(addReleaseProperties(once)).toBe(once);
  });

  test("keeps existing values (does not rewrite present properties)", () => {
    const src = PROPS + "\nandroid.enableMinifyInReleaseBuilds=false";
    const out = addReleaseProperties(src);
    expect(out).toContain("android.enableMinifyInReleaseBuilds=false");
    expect(out).toContain("android.r8.optimizedResourceShrinking=true");
  });

  test("is a fixed point on the committed android/gradle.properties (no git churn)", () => {
    const file = path.join(__dirname, "..", "..", "android", "gradle.properties");
    const src = fs.readFileSync(file, "utf8");
    expect(addReleaseProperties(src)).toBe(src);
  });
});

import { memo } from "react";
import { Linking, Platform, Pressable } from "react-native";
import { T as Text } from "../textScale";
import { useT } from "src/hooks/useI18n";
import { styles } from "../styles";

/**
 * Link to the Android store listing. WEB-ONLY: in the browser build this is
 * the only way to reach the Play Store page — a phone browser can install
 * the app from there, and a desktop visitor finds the app too. On native
 * Android the running game IS the listing, so there is nothing to link to.
 * A plain `Linking.openURL` like the inquiries button — no SDK, so nothing
 * to keep out of the web bundle.
 */
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.minus4kelvin.minesofdoom";

const PlayStoreButton = memo(function PlayStoreButton() {
  const t = useT();
  if (Platform.OS !== "web") return null;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={t("a11y.playStore")}
      onPress={() => Linking.openURL(PLAY_STORE_URL)}
      testID="play-store-button"
      // ≥44px tap target like the neighboring inquiries button:
      // 14px text (~20px line) + 12px padding each side.
      style={{ margin: 4, padding: 12, borderRadius: 6, backgroundColor: "#333" }}
    >
      <Text
        style={{ ...styles.text, color: "#eee", fontSize: 14, fontWeight: "bold" }}
      >
        {t("about.playStore")}
      </Text>
    </Pressable>
  );
});

export default PlayStoreButton;

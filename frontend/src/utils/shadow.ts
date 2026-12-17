import { Platform, ViewStyle } from "react-native";

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  let r = 0;
  let g = 0;
  let b = 0;

  if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16) || 0;
    g = parseInt(clean[1] + clean[1], 16) || 0;
    b = parseInt(clean[2] + clean[2], 16) || 0;
  } else if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16) || 0;
    g = parseInt(clean.slice(2, 4), 16) || 0;
    b = parseInt(clean.slice(4, 6), 16) || 0;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Cross-platform shadow helper:
 * Uses CSS `boxShadow` on Web (avoiding React Native Web's deprecated `shadow*` warnings)
 * and native `shadow*` / `elevation` props on iOS & Android.
 */
export function createShadow(
  color = "#000",
  offsetY = 2,
  opacity = 0.08,
  radius = 8,
  elevation = 2,
  offsetX = 0
): ViewStyle {
  if (Platform.OS === "web") {
    return {
      boxShadow: `${offsetX}px ${offsetY}px ${radius}px ${hexToRgba(color, opacity)}`,
    } as ViewStyle;
  }

  return {
    shadowColor: color,
    shadowOffset: { width: offsetX, height: offsetY },
    shadowOpacity: opacity,
    shadowRadius: radius,
    elevation,
  };
}

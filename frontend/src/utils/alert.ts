import { Alert, AlertButton, AlertOptions, Platform } from "react-native";

/**
 * Cross-platform alert helper for Android, iOS, and Web.
 * React Native Web's Alert.alert() is a no-op, so on Web this uses
 * window.confirm / window.alert and executes button callbacks reliably.
 */
export function showAlert(
  title: string,
  message?: string,
  buttons?: AlertButton[],
  options?: AlertOptions
): void {
  if (Platform.OS !== "web") {
    Alert.alert(title, message, buttons, options);
    return;
  }

  if (typeof window === "undefined") {
    return;
  }

  const text = message ? `${title}\n\n${message}` : title;

  if (buttons && buttons.length > 1) {
    const cancelBtn = buttons.find((b) => b.style === "cancel");
    const actionBtn =
      buttons.find((b) => b.style !== "cancel") || buttons[buttons.length - 1];

    const confirmed = window.confirm(text);
    if (confirmed) {
      actionBtn?.onPress?.();
    } else {
      cancelBtn?.onPress?.();
    }
    return;
  }

  window.alert(text);
  if (buttons && buttons.length === 1) {
    buttons[0]?.onPress?.();
  }
}

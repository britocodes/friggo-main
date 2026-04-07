import { PushNotifications } from "@capacitor/push-notifications";
import { LocalNotifications } from "@capacitor/local-notifications";
import { isNative } from "./capacitor";

// ── Web / PWA notification helpers ───────────────────────────────────────────

/**
 * Requests Notification permission on web/PWA.
 * Call this early (after a user gesture if possible, otherwise on startup).
 */
export async function requestWebNotificationPermission(): Promise<boolean> {
  if (isNative) return true;
  if (!("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const result = await Notification.requestPermission();
  return result === "granted";
}

/**
 * Sends a notification via the PWA Service Worker (works in background on Android/desktop)
 * or falls back to the plain Notification API.
 */
export async function sendWebNotification(
  title: string,
  body: string,
  options?: { tag?: string; icon?: string; badge?: string }
): Promise<void> {
  if (isNative) return;
  if (!("Notification" in window) || Notification.permission !== "granted")
    return;

  const notifOptions: NotificationOptions = {
    body,
    icon: options?.icon ?? "/friggo-icon.svg",
    badge: options?.badge ?? "/friggo-icon.svg",
    tag: options?.tag,
    silent: false
  };

  // Prefer SW showNotification (works when PWA is in background)
  if ("serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, notifOptions);
      return;
    } catch {
      // SW not available — fall through to Notification API
    }
  }

  // Fallback: plain browser Notification (only visible while tab is open)
  new Notification(title, notifOptions);
}

// ─────────────────────────────────────────────────────────────────────────────

const FRIGGO_SOUND = "friggo_notification.wav";
const CHANNEL_ID = "friggo_default";

/**
 * Creates the Android notification channel with the custom sound.
 */
async function ensureNotificationChannel() {
  if (!isNative) return;
  try {
    await LocalNotifications.createChannel({
      id: CHANNEL_ID,
      name: "Friggo",
      description: "Notificações do Friggo",
      importance: 4, // HIGH
      sound: FRIGGO_SOUND,
      vibration: true,
      lights: true,
      lightColor: "#22c55e"
    });
  } catch {
    // createChannel only works on Android; iOS ignores it
  }
}

/**
 * Registers the device for push notifications on native platforms.
 * On web, this is a no-op (the PWA service-worker handles it).
 */
export async function initPushNotifications() {
  if (!isNative) return;

  await ensureNotificationChannel();

  const permResult = await PushNotifications.requestPermissions();
  if (permResult.receive !== "granted") {
    console.warn("[Push] Permission not granted");
    return;
  }

  await PushNotifications.register();

  PushNotifications.addListener("registration", (token) => {
    console.log("[Push] Device token:", token.value);
    // TODO: send token.value to your backend (supabase profiles.push_token)
  });

  PushNotifications.addListener("registrationError", (err) => {
    console.error("[Push] Registration error:", err.error);
  });

  PushNotifications.addListener("pushNotificationReceived", (notification) => {
    console.log("[Push] Received in foreground:", notification);
    // Optionally show a local notification so the user sees it while in-app
    LocalNotifications.schedule({
      notifications: [
        {
          title: notification.title ?? "Friggo",
          body: notification.body ?? "",
          id: Date.now(),
          channelId: CHANNEL_ID,
          sound: FRIGGO_SOUND
        }
      ]
    });
  });

  PushNotifications.addListener("pushNotificationActionPerformed", (action) => {
    console.log("[Push] Action performed:", action);
    // TODO: navigate based on action.notification.data
  });
}

/**
 * Requests permission for local notifications (needed on iOS 10+).
 * Also creates the Android notification channel.
 */
export async function initLocalNotifications() {
  if (!isNative) return;

  // Create channel first so scheduled notifications have a channel to go to (Android)
  await ensureNotificationChannel();

  const perm = await LocalNotifications.requestPermissions();
  if (perm.display !== "granted") {
    console.warn("[LocalNotif] Permission not granted");
  }
}

/**
 * Schedule a local notification (works on all platforms).
 * On web/PWA uses the Notification API / Service Worker.
 */
export async function scheduleLocalNotification(
  title: string,
  body: string,
  delayMs = 0,
  tag?: string
) {
  if (!isNative) {
    if (delayMs > 0) {
      setTimeout(() => sendWebNotification(title, body, { tag }), delayMs);
    } else {
      await sendWebNotification(title, body, { tag });
    }
    return;
  }

  await LocalNotifications.schedule({
    notifications: [
      {
        title,
        body,
        id: Date.now(),
        channelId: CHANNEL_ID,
        sound: FRIGGO_SOUND,
        schedule:
          delayMs > 0 ? { at: new Date(Date.now() + delayMs) } : undefined
      }
    ]
  });
}

import { useEffect, useRef } from "react";
import { router } from "expo-router";
import * as Notifications from "expo-notifications";

/** Opens the screen a tapped reminder points to (`data.url`), once navigation and the session are ready. */
export function useNotificationRouting(ready: boolean) {
  const response = Notifications.useLastNotificationResponse();
  const handled = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || !response) return;
    const { identifier, content } = response.notification.request;
    const url = content.data?.url;
    if (handled.current === identifier || typeof url !== "string") return;
    handled.current = identifier;
    router.push(url as never);
  }, [ready, response]);
}

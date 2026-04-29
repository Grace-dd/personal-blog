import { useEffect, useRef } from "react";

export const useRealtimeStream = ({ postId, enabled, onEvent }) => {
  const onEventRef = useRef(onEvent);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const token = localStorage.getItem("blog_token") || "";
    const baseUrl =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
    const streamUrl = new URL(baseUrl.replace(/\/api$/, "/api/realtime/stream"));

    if (token) {
      streamUrl.searchParams.set("token", token);
    }

    if (postId) {
      streamUrl.searchParams.set("postId", postId);
    }

    const source = new EventSource(streamUrl.toString());
    const events = [
      "notification:new",
      "post:interaction",
      "comment:created",
      "comment:updated",
      "comment:deleted",
      "comment:liked"
    ];

    events.forEach((eventName) => {
      source.addEventListener(eventName, (event) => {
        try {
          onEventRef.current(eventName, JSON.parse(event.data));
        } catch {
          onEventRef.current(eventName, {});
        }
      });
    });

    return () => {
      source.close();
    };
  }, [enabled, postId]);
};

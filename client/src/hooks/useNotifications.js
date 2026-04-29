import { useCallback, useEffect } from "react";
import {
  getNotifications,
  getNotificationSummary,
  markAllNotificationsRead,
  markNotificationRead
} from "../services/interactionService";
import { useNotificationsContext } from "../state/NotificationsContext";
import { useRealtimeStream } from "./useRealtimeStream";

export const useNotifications = ({ enabled = true } = {}) => {
  const { state, dispatch } = useNotificationsContext();
  const isLoggedIn = Boolean(localStorage.getItem("blog_token"));

  const loadNotifications = useCallback(
    async (params = {}) => {
      if (!enabled || !isLoggedIn) {
        return;
      }

      dispatch({ type: "LOAD_START" });
      try {
        const response = await getNotifications(params);
        dispatch({
          type: "LOAD_SUCCESS",
          payload: {
            items: response.data.items,
            unreadCount: response.data.unreadCount,
            pagination: response.data.pagination
          }
        });
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error.response?.data?.message || "Failed to load notifications"
        });
      }
    },
    [dispatch, enabled, isLoggedIn]
  );

  const refreshSummary = useCallback(async () => {
    if (!enabled || !isLoggedIn) {
      return;
    }

    try {
      const response = await getNotificationSummary();
      dispatch({
        type: "SUMMARY_SUCCESS",
        payload: response.data
      });
    } catch {
      // Keep the current UI state if summary refresh fails.
    }
  }, [dispatch, enabled, isLoggedIn]);

  const handleMarkRead = useCallback(
    async (id) => {
      const response = await markNotificationRead(id);
      dispatch({
        type: "MARK_READ",
        payload: response.data.notification,
        meta: { unreadCount: response.data.unreadCount }
      });
      return response;
    },
    [dispatch]
  );

  const handleMarkAllRead = useCallback(async () => {
    const response = await markAllNotificationsRead();
    dispatch({ type: "MARK_ALL_READ" });
    return response;
  }, [dispatch]);

  const dismissReminder = useCallback(
    (id) => dispatch({ type: "DISMISS_REMINDER", payload: id }),
    [dispatch]
  );

  useRealtimeStream({
    enabled: enabled && isLoggedIn,
    onEvent: (eventName, payload) => {
      if (eventName !== "notification:new") {
        return;
      }

      dispatch({ type: "ADD_NOTIFICATION", payload });
    }
  });

  useEffect(() => {
    if (!enabled || !isLoggedIn) {
      return undefined;
    }

    refreshSummary();
    const interval = setInterval(() => {
      refreshSummary();
    }, 30000);

    return () => clearInterval(interval);
  }, [enabled, isLoggedIn, refreshSummary]);

  return {
    ...state,
    loadNotifications,
    refreshSummary,
    markRead: handleMarkRead,
    markAllRead: handleMarkAllRead,
    dismissReminder
  };
};

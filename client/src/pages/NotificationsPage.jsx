import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MessageReminder from "../components/MessageReminder";
import NotificationCenter from "../components/NotificationCenter";
import { useNotifications } from "../hooks/useNotifications";

export default function NotificationsPage() {
  const navigate = useNavigate();
  const {
    items,
    unreadCount,
    reminders,
    error,
    loadNotifications,
    markRead,
    markAllRead,
    dismissReminder
  } = useNotifications({ enabled: true });

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-[2rem] border border-rose-200 bg-rose-50 p-8 text-rose-700">
          {error}
        </div>
      </main>
    );
  }

  return (
    <>
      <MessageReminder items={reminders} onDismiss={dismissReminder} />
      <NotificationCenter
        notifications={items}
        unreadCount={unreadCount}
        onMarkRead={async (id) => {
          try {
            await markRead(id);
          } catch (requestError) {
            if (requestError.response?.status === 401) {
              navigate("/auth");
            }
          }
        }}
        onMarkAllRead={async () => {
          try {
            await markAllRead();
          } catch (requestError) {
            if (requestError.response?.status === 401) {
              navigate("/auth");
            }
          }
        }}
      />
    </>
  );
}

import { createContext, useContext, useMemo, useReducer } from "react";

const NotificationsContext = createContext(null);

const initialState = {
  items: [],
  unreadCount: 0,
  latest: [],
  reminders: [],
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
    hasNextPage: false
  },
  loading: false,
  error: ""
};

const dedupeById = (items) => {
  const map = new Map();
  items.forEach((item) => map.set(item._id, item));
  return [...map.values()];
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: "" };
    case "LOAD_SUCCESS":
      return {
        ...state,
        loading: false,
        items: action.payload.items,
        unreadCount: action.payload.unreadCount,
        pagination: action.payload.pagination,
        error: ""
      };
    case "SUMMARY_SUCCESS":
      return {
        ...state,
        unreadCount: action.payload.unreadCount,
        latest: action.payload.latest
      };
    case "ADD_NOTIFICATION":
      return {
        ...state,
        items: dedupeById([action.payload, ...state.items]),
        latest: dedupeById([action.payload, ...state.latest]).slice(0, 5),
        reminders: [action.payload, ...state.reminders].slice(0, 3),
        unreadCount: state.unreadCount + 1
      };
    case "MARK_READ":
      return {
        ...state,
        items: state.items.map((item) =>
          item._id === action.payload._id ? action.payload : item
        ),
        latest: state.latest.map((item) =>
          item._id === action.payload._id ? action.payload : item
        ),
        unreadCount: action.meta.unreadCount
      };
    case "MARK_ALL_READ":
      return {
        ...state,
        items: state.items.map((item) => ({ ...item, read: true })),
        latest: state.latest.map((item) => ({ ...item, read: true })),
        unreadCount: 0
      };
    case "DISMISS_REMINDER":
      return {
        ...state,
        reminders: state.reminders.filter((item) => item._id !== action.payload)
      };
    case "SET_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export function NotificationsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export const useNotificationsContext = () => {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error(
      "useNotificationsContext must be used within NotificationsProvider"
    );
  }
  return context;
};

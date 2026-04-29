import { createContext, useContext, useMemo, useReducer } from "react";

const FeedContext = createContext(null);

const initialState = {
  items: [],
  pagination: {
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false
  },
  filters: {
    sortBy: "latest",
    status: "published",
    q: "",
    tag: "",
    authorQuery: ""
  },
  tags: [],
  loading: false,
  loadingMore: false,
  error: "",
  initialized: false
};

const uniqueById = (items) => {
  const map = new Map();
  items.forEach((item) => {
    map.set(item._id, item);
  });
  return [...map.values()];
};

const feedReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_START":
      return {
        ...state,
        loading: true,
        error: "",
        filters: action.payload.filters ?? state.filters
      };
    case "LOAD_SUCCESS":
      return {
        ...state,
        loading: false,
        initialized: true,
        items: action.payload.items,
        pagination: action.payload.pagination,
        filters: action.payload.filters,
        error: ""
      };
    case "SET_TAGS":
      return {
        ...state,
        tags: action.payload
      };
    case "LOAD_MORE_START":
      return {
        ...state,
        loadingMore: true,
        error: ""
      };
    case "LOAD_MORE_SUCCESS":
      return {
        ...state,
        loadingMore: false,
        initialized: true,
        items: uniqueById([...state.items, ...action.payload.items]),
        pagination: action.payload.pagination,
        filters: action.payload.filters,
        error: ""
      };
    case "LOAD_ERROR":
      return {
        ...state,
        loading: false,
        loadingMore: false,
        error: action.payload
      };
    case "REMOVE_POST":
      return {
        ...state,
        items: state.items.filter((item) => item._id !== action.payload),
        pagination: {
          ...state.pagination,
          total: Math.max(state.pagination.total - 1, 0)
        }
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

export function FeedProvider({ children }) {
  const [state, dispatch] = useReducer(feedReducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export const useFeedContext = () => {
  const context = useContext(FeedContext);

  if (!context) {
    throw new Error("useFeedContext must be used within FeedProvider");
  }

  return context;
};

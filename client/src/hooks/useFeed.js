import { useCallback } from "react";
import { getPosts, getTags } from "../services/postService";
import { useFeedContext } from "../state/FeedContext";

export const useFeed = () => {
  const { state, dispatch } = useFeedContext();

  const loadFeed = useCallback(
    async (filters = state.filters) => {
      dispatch({ type: "LOAD_START", payload: { filters } });

      try {
        const response = await getPosts({
          page: 1,
          limit: state.pagination.limit,
          ...filters
        });

        dispatch({
          type: "LOAD_SUCCESS",
          payload: {
            items: response.data.items,
            pagination: response.data.pagination,
            filters: response.data.filters
          }
        });
      } catch (error) {
        dispatch({
          type: "LOAD_ERROR",
          payload: error.response?.data?.message || "Failed to load feed"
        });
      }
    },
    [dispatch, state.filters, state.pagination.limit]
  );

  const loadMore = useCallback(async () => {
    if (state.loadingMore || !state.pagination.hasNextPage) {
      return;
    }

    dispatch({ type: "LOAD_MORE_START" });

    try {
      const nextPage = state.pagination.page + 1;
      const response = await getPosts({
        page: nextPage,
        limit: state.pagination.limit,
        ...state.filters
      });

      dispatch({
        type: "LOAD_MORE_SUCCESS",
        payload: {
          items: response.data.items,
          pagination: response.data.pagination,
          filters: response.data.filters
        }
      });
    } catch (error) {
      dispatch({
        type: "LOAD_ERROR",
        payload: error.response?.data?.message || "Failed to load more posts"
      });
    }
  }, [dispatch, state.filters, state.loadingMore, state.pagination]);

  const removePostFromFeed = useCallback(
    (id) => dispatch({ type: "REMOVE_POST", payload: id }),
    [dispatch]
  );

  const loadTags = useCallback(async () => {
    try {
      const response = await getTags({ limit: 16 });
      dispatch({ type: "SET_TAGS", payload: response.data.items });
    } catch {
      dispatch({ type: "SET_TAGS", payload: [] });
    }
  }, [dispatch]);

  return {
    ...state,
    loadFeed,
    loadMore,
    removePostFromFeed,
    loadTags
  };
};

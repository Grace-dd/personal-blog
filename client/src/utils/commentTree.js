const hasCommentInTree = (comments, targetId) =>
  comments.some(
    (comment) =>
      comment._id === targetId ||
      (comment.replies?.length ? hasCommentInTree(comment.replies, targetId) : false)
  );

export const insertCommentIntoTree = (comments, newComment) => {
  if (hasCommentInTree(comments, newComment._id)) {
    return comments;
  }

  if (!newComment.parentComment) {
    return [...comments, newComment];
  }

  return comments.map((comment) => {
    if (comment._id === newComment.parentComment) {
      return {
        ...comment,
        replies: [...(comment.replies || []), newComment]
      };
    }

    if (comment.replies?.length) {
      return {
        ...comment,
        replies: insertCommentIntoTree(comment.replies, newComment)
      };
    }

    return comment;
  });
};

export const updateCommentInTree = (comments, updatedComment) =>
  comments.map((comment) => {
    if (comment._id === updatedComment._id) {
      return {
        ...comment,
        ...updatedComment,
        replies: comment.replies || []
      };
    }

    if (comment.replies?.length) {
      return {
        ...comment,
        replies: updateCommentInTree(comment.replies, updatedComment)
      };
    }

    return comment;
  });

export const removeCommentFromTree = (comments, targetId) =>
  comments
    .filter((comment) => comment._id !== targetId)
    .map((comment) => ({
      ...comment,
      replies: comment.replies?.length
        ? removeCommentFromTree(comment.replies, targetId)
        : []
    }));

export const updateCommentInteractionsInTree = (comments, commentId, interactions) =>
  comments.map((comment) => {
    if (comment._id === commentId) {
      return {
        ...comment,
        interactions: {
          ...comment.interactions,
          ...interactions
        }
      };
    }

    if (comment.replies?.length) {
      return {
        ...comment,
        replies: updateCommentInteractionsInTree(
          comment.replies,
          commentId,
          interactions
        )
      };
    }

    return comment;
  });

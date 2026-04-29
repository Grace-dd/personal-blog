const buildUserProfile = (user, viewerId = null) => {
  const isOwner = viewerId && String(user._id) === String(viewerId);
  const showEmail = isOwner || user.settings?.showEmail;

  return {
    _id: user._id,
    id: user._id,
    username: user.username,
    displayName: user.displayName || user.username,
    role: user.role || "user",
    email: showEmail ? user.email : "",
    bio: user.bio || "",
    avatarUrl: user.avatarUrl || "",
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    settings: isOwner
      ? {
          profileVisibility: user.settings?.profileVisibility || "public",
          showEmail: Boolean(user.settings?.showEmail),
          allowNotifications: user.settings?.allowNotifications !== false,
          searchableProfile: user.settings?.searchableProfile !== false,
          appearance: {
            theme: user.settings?.appearance?.theme || "light",
            language: user.settings?.appearance?.language || "zh"
          },
          feedPreferences: {
            interests: user.settings?.feedPreferences?.interests || [],
            compactMode: Boolean(user.settings?.feedPreferences?.compactMode),
            showRecommendations:
              user.settings?.feedPreferences?.showRecommendations !== false
          }
        }
      : undefined
  };
};

module.exports = {
  buildUserProfile
};

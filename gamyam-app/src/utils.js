// src/utils.js
export const mapPostsWithUsers = (posts, users) => {
  const userMap = users.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {});
  return posts.map(post => ({
    ...post,
    username: userMap[post.userId]?.username || 'Unknown User',
    user: userMap[post.userId] || null,
  }));
};


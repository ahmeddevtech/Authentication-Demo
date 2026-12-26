export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'auth_token');
  if (!token) {
    throw createError({ statusCode: 401, message: 'Unauthorized' });
  }

  const userID = sessions.get(token);
  if (!userID) {
    throw createError({ statusCode: 401, message: 'Unauthorized' });
  }

  const entry = users.find((stored) => stored.user.id === userID);
  if (!entry) {
    throw createError({ statusCode: 401, message: 'Unauthorized' });
  }

  return { user: entry.user };
});

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'auth_token');
  if (token) {
    sessions.delete(token);
  }

  deleteCookie(event, 'auth_token', { httpOnly: true, sameSite: 'lax', path: '/', secure: !import.meta.dev });

  return { ok: true };
});

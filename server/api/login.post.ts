import { StoredUser } from '../utils/store';

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);

  if (typeof email !== 'string' || typeof password !== 'string') {
    throw createError({ statusCode: 400, message: 'TypeError : one of the email or password is not a string !' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    throw createError({ statusCode: 400, message: 'You need to enter your email to log in!' });
  } else if (normalizedEmail.length < 4) {
    throw createError({ statusCode: 400, message: 'minimum email length {4 chars}!' });
  } else if (!validateEmail(normalizedEmail)) {
    throw createError({ statusCode: 400, message: 'Your email is invalid {Format : email@example.domain}' });
  }

  if (!password) {
    throw createError({ statusCode: 400, message: 'You need to enter a password to log in!' });
  } else if (password.length < 8) {
    throw createError({ statusCode: 400, message: 'minimum password length {8 chars}!' });
  } else if (!validatePassword(password)) {
    throw createError({ statusCode: 400, message: 'Your password is invalid {Format : Example90##}!' });
  }

  const entry = users.find((stored) => stored.user.email.trim().toLowerCase() === normalizedEmail);

  if (!entry) {
    throw createError({ statusCode: 401, message: 'Unauthorized : wrong username or password' });
  }

  const isValidPassword = await verifyPassword(password, entry.password);
  if (!isValidPassword) {
    throw createError({ statusCode: 401, message: 'Unauthorized : wrong username or password' });
  }

  const token = crypto.randomUUID();
  sessions.set(token, entry.user.id);
  setCookie(event, 'auth_token', token, { httpOnly: true, sameSite: 'lax', path: '/', secure: !import.meta.dev });
  setResponseStatus(event, 200);
  return { user: entry.user };
});

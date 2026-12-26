export default defineEventHandler(async (event) => {
  const { name, email, password } = await readBody(event);

  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    throw createError({
      statusCode: 400,
      message: 'TypeError : one of the name or email or password is not a string !',
    });
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedName) {
    throw createError({ statusCode: 400, message: 'You need to enter your name to sign up!' });
  } else if (normalizedName.length < 2) {
    throw createError({ statusCode: 400, message: 'minimum name length {2 chars}!' });
  }

  if (!normalizedEmail) {
    throw createError({ statusCode: 400, message: 'You need to enter your email to sign up!' });
  } else if (normalizedEmail.length < 4) {
    throw createError({ statusCode: 400, message: 'minimum email length {4 chars}!' });
  } else if (!validateEmail(normalizedEmail)) {
    throw createError({ statusCode: 400, message: 'Your email is invalid {Format : email@example.domain}' });
  }

  if (!password) {
    throw createError({ statusCode: 400, message: 'You need to enter a password to sign up!' });
  } else if (password.length < 8) {
    throw createError({ statusCode: 400, message: 'minimum password length {8 chars}!' });
  } else if (!validatePassword(password)) {
    throw createError({ statusCode: 400, message: 'Your password is invalid {Format : Example90##}!' });
  }

  for (let i = 0; i < users.length; i++) {
    const storedEmail = users[i]?.user.email.trim().toLowerCase();
    const userName = users[i]?.user.name.trim().toLowerCase();
    if (storedEmail === normalizedEmail) {
      throw createError({ statusCode: 409, message: 'This email is already used!' });
    }
    if (userName === normalizedName.toLowerCase()) {
      throw createError({ statusCode: 409, message: 'This name is already used!' });
    }
  }

  const id = crypto.randomUUID();
  const hash = await hashPassword(password);
  if (!hash) {
    throw createError({ statusCode: 500, message: 'Some thing went wrong while saving password!' });
  }
  const newUser: StoredUser = { user: { id, name: normalizedName, email: normalizedEmail }, password: hash };
  users.push(newUser);
  const token = crypto.randomUUID();
  sessions.set(token, newUser.user.id);
  setCookie(event, 'auth_token', token, { httpOnly: true, sameSite: 'lax', path: '/', secure: !import.meta.dev });
  setResponseStatus(event, 201);
  return { user: newUser.user };
});

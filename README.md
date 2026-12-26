# Authentication Demo

A small Nuxt application demonstrating account registration, sign-in, and protected-page access. It includes a responsive login and sign-up experience backed by a simple server API.

## Features

- Create an account with a name, email address, and password.
- Sign in and sign out using an HTTP-only session cookie.
- Protect the home page and redirect unauthenticated visitors to the login page.
- Validate credentials on the server and hash passwords with bcrypt.
- Responsive login and sign-up pages.

## Tech stack

- Nuxt 4 and Vue 3
- TypeScript
- Tailwind CSS
- `bcryptjs`

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run generate` | Generate a static version of the app |

## Demo limitations

Users and sessions are stored in memory. They are lost when the server restarts, and this storage is not suitable for production. Use a persistent database and review the authentication and session configuration before deploying a real application.

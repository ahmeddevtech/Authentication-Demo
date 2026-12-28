# Authentication Demo with Nuxt

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82?style=for-the-badge&logo=nuxtdotjs&logoColor=white" alt="Nuxt 4" />
  <img src="https://img.shields.io/badge/Vue.js-3.5-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white" alt="Vue.js 3.5" />
  <img src="https://img.shields.io/badge/TypeScript-7.1-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 7.1" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4" />
  <img src="https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint 10" />
  <img src="https://img.shields.io/badge/Prettier-configured-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier configuration" />
</p>

<p align="center">
  A responsive authentication demo with a live GitHub profile and repository dashboard.
</p>

<p align="center">
  <a href="https://authentication-demo-nu.vercel.app/"><strong>Visit the live demo →</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/ahmeddevtech/Authentication-Demo">Source code</a>
</p>

---

## 1. What is this project?

Authentication Demo is a Nuxt application that brings together account registration, sign-in, and a protected profile dashboard. The authentication flow demonstrates server-side validation and password hashing, while the dashboard fetches and displays the public GitHub profile and repositories for `ahmeddevtech`.

| Area | What you can do |
| --- | --- |
| **Sign up** | Create an account with a name, email, and password. |
| **Sign in** | Authenticate with your account and receive a secure session cookie. |
| **GitHub dashboard** | View profile details and a responsive grid of public repositories. |
| **Refresh profile** | Request fresh GitHub data instead of using the current server cache. |

Unauthenticated visitors are redirected to the sign-in page. The protected dashboard displays the latest cached profile data when available, and new public repositories are included automatically when GitHub data is refreshed.

## 2. How is it built?

### Languages and tools

<p>
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxtdotjs&logoColor=white" alt="Nuxt 4" />
  <img src="https://img.shields.io/badge/Vue.js-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue.js 3.5" />
  <img src="https://img.shields.io/badge/TypeScript-7.1-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 7.1" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4" />
  <img src="https://img.shields.io/badge/ESLint-10-4B32C3?style=flat-square&logo=eslint&logoColor=white" alt="ESLint 10" />
  <img src="https://img.shields.io/badge/Prettier-configured-F7B93E?style=flat-square&logo=prettier&logoColor=black" alt="Prettier configuration" />
  <img src="https://img.shields.io/badge/Vercel-deployed-black?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
</p>

- **Nuxt 4 and Vue 3** provide file-based routing, server API routes, and reactive components using the Composition API.
- **TypeScript** defines the authentication and GitHub profile data contracts.
- **Tailwind CSS** supplies the responsive utility-first styling for the authentication forms and dark GitHub-inspired dashboard.
- **Nuxt route middleware** checks the current session before allowing access to the dashboard.
- **Server API routes** handle registration, login, logout, session lookup, and GitHub profile requests.
- **bcryptjs** hashes passwords before they are stored.
- **GitHub REST API** supplies the public profile and paginated repository data. The server caches successful profile responses for ten minutes; the dashboard Refresh action bypasses that cache.
- **ESLint** is configured through `@nuxt/eslint`. Formatting preferences are recorded in `.prettierrc`; Prettier itself is not currently included as an npm dependency.

### Workflow

1. A visitor creates an account or signs in through the Nuxt pages.
2. The server validates the submitted values, checks credentials, and sets an HTTP-only `auth_token` cookie.
3. Middleware requests the current session and redirects visitors without a valid session to `/login`.
4. The dashboard requests `/api/github-profile`; the server authenticates the request before reading the cache or calling GitHub.
5. GitHub profile fields are mapped into typed frontend data and rendered by the profile page and reusable repository cards.

### Project structure

```text
app/
├── assets/style/          # Global Tailwind stylesheet
├── components/            # Navigation bar and repository card
├── composables/           # Shared authentication state and actions
├── middleware/            # Protected-route session check
├── pages/                 # Dashboard, login, and signup pages
└── app.vue                # App shell and SEO metadata
server/
├── api/                   # Auth, session, and GitHub profile endpoints
└── utils/                 # In-memory store, password, and validation helpers
shared/
└── types/                 # Shared authentication and GitHub data types
public/
├── readme/                # Screenshots used in this README
└── ...                    # Static images, preview image, and favicon
nuxt.config.ts             # Nuxt modules and Nitro configuration
eslint.config.mjs          # Nuxt ESLint configuration
```

### Run locally

```bash
git clone https://github.com/ahmeddevtech/Authentication-Demo.git
cd Authentication-Demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create and preview a production build:

```bash
npm run build
npm run preview
```

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Nuxt development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run generate` | Generate a static version of the app |

## 3. Preview, Vercel deployment, and live URL

<p align="center">
  <a href="https://authentication-demo-nu.vercel.app/">
    <img src="https://img.shields.io/badge/Vercel-Live-black?logo=vercel" alt="Deployed with Vercel" />
  </a>
</p>

<p align="center">
  <a href="https://authentication-demo-nu.vercel.app/">
    <img src="./public/preview.jpeg" alt="Authentication Demo sign-in and sign-up preview" width="800" />
  </a>
</p>

<p align="center">
  <img src="./public/readme/sign-in.png" alt="Authentication Demo sign-in page" width="48%" />
  <img src="./public/readme/sign-up.png" alt="Authentication Demo sign-up page" width="48%" />
</p>

<p align="center">
  <a href="https://authentication-demo-nu.vercel.app/">
    <img src="./public/readme/github-profile.png" alt="GitHub-inspired profile dashboard with responsive repository cards" width="800" />
  </a>
</p>

- **Live website:** [authentication-demo-nu.vercel.app](https://authentication-demo-nu.vercel.app/)
- **Source repository:** [ahmeddevtech/Authentication-Demo](https://github.com/ahmeddevtech/Authentication-Demo)

Vercel hosts the deployed Nuxt application. The GitHub profile is read from GitHub's public REST API by the server; no GitHub token is required or exposed to the browser.

## Demo limitations

This project is intended as an authentication demo, not a production-ready identity system. User records and sessions are kept in memory and disappear when the server restarts; multiple server instances do not share that state. For production use, replace the in-memory store with a persistent database and shared session storage, and add the operational protections required by your deployment.

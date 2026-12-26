<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-300 p-2 sm:p-4">
    <section
      class="grid min-h-[calc(100vh-1rem)] w-full max-w-7xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5 sm:min-h-[calc(100vh-2rem)] md:grid-cols-2"
      aria-label="Login">
      <div class="relative hidden min-h-full overflow-hidden md:block">
        <NuxtImg
          src="/pattern2.jpg"
          alt="Warm light glowing in a row of vintage bulbs"
          class="absolute inset-0 h-full w-full object-cover"
          placeholder />
        <div class="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/15 to-slate-950/75"></div>
        <div
          class="absolute left-8 top-8 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.65rem] font-semibold tracking-[0.18em] text-white shadow-lg backdrop-blur-md sm:left-10 sm:top-10">
          <span class="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.9)]"></span>
          PRIVATE BY DESIGN
        </div>
        <p
          class="absolute inset-x-0 top-[24%] text-center font-serif text-4xl font-medium tracking-[0.16em] text-white drop-shadow-lg sm:text-5xl">
          WELCOME BACK
        </p>
        <div
          class="absolute inset-x-6 bottom-6 rounded-2xl border border-white/20 bg-slate-950/30 p-5 text-white shadow-xl backdrop-blur-sm sm:inset-x-10 sm:bottom-10 sm:p-7">
          <p class="mb-4 flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.24em] text-white/80">
            <span class="h-px w-8 bg-white/70"></span>
            YOUR SPACE, READY WHEN YOU ARE
          </p>
          <h2 class="mb-3 max-w-sm font-serif text-2xl leading-tight sm:text-3xl">Pick up right where you left off.</h2>
          <p class="max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Sign in to reach your account through a calm, secure experience built around you.
          </p>
        </div>
      </div>

      <div class="relative flex items-center justify-center overflow-hidden bg-white px-6 py-16 sm:px-12 lg:px-16">
        <div class="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl"></div>

        <div class="absolute right-7 top-7 flex items-center gap-3 sm:right-10 sm:top-9">
          <div class="text-right">
            <p class="text-xs font-bold tracking-[0.16em] text-slate-900">SECURE ACCESS</p>
            <p class="mt-0.5 text-xs text-slate-500">Welcome to your account</p>
          </div>
          <span class="grid h-10 w-10 place-items-center rounded-xl bg-blue-950 text-white shadow-lg shadow-blue-950/20">
            <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5" aria-hidden="true">
              <path
                d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10m-10 0h11a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5v-7A1.5 1.5 0 0 1 6.5 10Z"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round" />
              <path d="M12 14v2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
          </span>
        </div>

        <div class="relative z-10 w-full max-w-md pt-12">
          <div class="mb-9">
            <p class="mb-3 text-xs font-bold tracking-[0.22em] text-indigo-800">MEMBER SIGN IN</p>
            <h1 class="font-serif text-4xl font-medium leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Good to see
              <span class="text-indigo-900">you again.</span>
            </h1>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Enter your details below to securely continue to your account.
            </p>
          </div>

          <form class="space-y-5" @submit.prevent="submitLogin">
            <div class="space-y-2">
              <label for="email" class="block text-sm font-semibold text-slate-800">Email address</label>
              <input
                id="email"
                v-model.trim="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autocomplete="email"
                required
                class="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-700 focus:bg-white focus:ring-4 focus:ring-indigo-700/10" />
            </div>

            <div class="space-y-2">
              <label for="password" class="block text-sm font-semibold text-slate-800">Password</label>
              <input
                id="password"
                v-model="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
                minlength="8"
                class="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-700 focus:bg-white focus:ring-4 focus:ring-indigo-700/10" />
            </div>

            <p
              v-if="errorMessage"
              class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert">
              {{ errorMessage }}
            </p>

            <button
              type="submit"
              :disabled="loading"
              class="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-950 via-indigo-900 to-indigo-800 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-950/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-950/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0">
              <span>{{ loading ? 'Signing you in...' : 'Sign in to your account' }}</span>
              <svg
                v-if="!loading"
                viewBox="0 0 20 20"
                fill="none"
                class="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true">
                <path
                  d="M4 10h12m-5-5 5 5-5 5"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
              <span v-else class="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
            </button>
          </form>

          <p class="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
            New to the platform?
            <NuxtLink to="/signup" class="ml-1 font-semibold text-indigo-900 hover:text-indigo-700 hover:underline">
              Create an account
            </NuxtLink>
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
  const email = ref('');
  const password = ref('');
  const errorMessage = ref('');
  const { login, loading } = useDemoAuth();

  async function submitLogin() {
    errorMessage.value = '';

    try {
      await login({ email: email.value, password: password.value });
      await navigateTo('/');
    } catch (error: any) {
      errorMessage.value =
        error?.data?.message || (error instanceof Error ? error.message : 'Unable to log in. Please try again.');
    }
  }
</script>

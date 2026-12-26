<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-300 p-2 sm:p-4">
    <section
      class="grid min-h-[calc(100vh-1rem)] w-full max-w-7xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5 sm:min-h-[calc(100vh-2rem)] md:grid-cols-2"
      aria-label="Sign up">
      <div class="relative flex items-center justify-center overflow-hidden bg-white px-6 py-16 sm:px-12 lg:px-16">
        <div
          class="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl"></div>
        <div
          class="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl"></div>

        <div class="absolute left-7 top-7 flex items-center gap-3 sm:left-10 sm:top-9">
          <span
            class="grid h-10 w-10 place-items-center rounded-xl bg-blue-950 text-white shadow-lg shadow-blue-950/20">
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
          <div>
            <p class="text-xs font-bold tracking-[0.16em] text-slate-900">SECURE ACCESS</p>
            <p class="mt-0.5 text-xs text-slate-500">Your account starts here</p>
          </div>
        </div>

        <div class="relative z-10 w-full max-w-md pt-12">
          <div class="mb-8">
            <p class="mb-3 text-xs font-bold tracking-[0.22em] text-indigo-800">CREATE YOUR ACCOUNT</p>
            <h1 class="font-serif text-4xl font-medium leading-tight tracking-tight text-slate-950 sm:text-5xl">
              A fresh start,
              <span class="text-indigo-900">made secure.</span>
            </h1>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Create your account to keep your details safe and make getting started feel effortless.
            </p>
          </div>

          <form class="space-y-5" @submit.prevent="submitSignup">
            <div class="space-y-2">
              <label for="name" class="block text-sm font-semibold text-slate-800">Full name</label>
              <input
                id="name"
                v-model.trim="name"
                type="text"
                name="name"
                placeholder="Your name"
                autocomplete="name"
                required
                minlength="2"
                class="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-700 focus:bg-white focus:ring-4 focus:ring-indigo-700/10" />
            </div>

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
                placeholder="Create a strong password"
                autocomplete="new-password"
                required
                minlength="8"
                class="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-700 focus:bg-white focus:ring-4 focus:ring-indigo-700/10" />
              <p class="text-xs leading-relaxed text-slate-500">
                At least 8 characters, with uppercase and lowercase letters, a number, and a symbol.
              </p>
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
              <span>{{ loading ? 'Creating your account...' : 'Create your account' }}</span>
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
            Already have an account?
            <NuxtLink to="/login" class="ml-1 font-semibold text-indigo-900 hover:text-indigo-700 hover:underline">
              Log in
            </NuxtLink>
          </p>
        </div>
      </div>

      <div class="relative hidden min-h-full overflow-hidden md:block">
        <NuxtImg
          src="/pattern1.jpg"
          alt="A cat reaching up with one paw"
          class="absolute inset-0 h-full w-full object-cover"
          placeholder />
        <div class="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/10 to-slate-950/65"></div>
        <p
          class="absolute inset-x-0 top-[22%] text-center font-serif text-3xl font-medium tracking-[0.22em] text-white drop-shadow-lg sm:text-4xl">
          JOIN US
        </p>
        <div
          class="absolute inset-x-6 bottom-6 rounded-2xl border border-white/20 bg-slate-950/25 p-5 text-white shadow-xl backdrop-blur-sm sm:inset-x-10 sm:bottom-10 sm:p-7">
          <p class="mb-4 flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.24em] text-white/80">
            <span class="h-px w-8 bg-white/70"></span>
            YOUR ACCOUNT, YOUR SPACE
          </p>
          <h2 class="mb-3 max-w-sm font-serif text-2xl leading-tight sm:text-3xl">Make room for what matters.</h2>
          <p class="max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            A secure, straightforward place to begin your next chapter.
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
  const name = ref('');
  const email = ref('');
  const password = ref('');
  const errorMessage = ref('');
  const { signup, loading } = useDemoAuth();

  async function submitSignup() {
    errorMessage.value = '';

    try {
      await signup({ name: name.value, email: email.value, password: password.value });
      await navigateTo('/');
    } catch (error: unknown) {
      const responseMessage =
        error &&
        typeof error === 'object' &&
        'data' in error &&
        error.data &&
        typeof error.data === 'object' &&
        'message' in error.data &&
        typeof error.data.message === 'string'
          ? error.data.message
          : null;

      errorMessage.value =
        responseMessage ||
        (error instanceof Error ? error.message : 'Unable to create your account. Please try again.');
    }
  }
</script>

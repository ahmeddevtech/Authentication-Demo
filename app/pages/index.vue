<template>
  <div class="min-h-screen bg-[#010409] text-[#c9d1d9]">
    <NavigationBar
      :display-name="authUser?.name || githubData?.profile.login || 'User'"
      :refreshing="pending"
      @refresh="refreshGithub"
      @logout="logout" />

    <main class="mx-auto max-w-[1280px] px-4 pb-6 pt-14 sm:px-6 sm:pt-16 lg:px-8">
      <div
        v-if="showWelcome"
        role="status"
        aria-live="polite"
        class="mb-6 flex items-start justify-between gap-4 rounded-lg border border-emerald-800/70 bg-emerald-950/40 px-4 py-4 shadow-sm shadow-emerald-950/20 sm:items-center sm:px-5">
        <div class="flex items-start gap-3">
          <span class="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-emerald-400">
            <svg viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4" aria-hidden="true">
              <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm3.03 4.28-3.5 4a.75.75 0 0 1-1.1.03l-1.75-1.75a.75.75 0 0 1 1.06-1.06l1.18 1.18 2.98-3.4a.75.75 0 1 1 1.13 1Z" />
            </svg>
          </span>
          <p class="pt-1 text-sm leading-6 text-emerald-100">
            <span class="font-semibold text-emerald-300">Great Authontication,</span>
            This is my github profile, i have a lotof other projects, go ahead check them
          </p>
        </div>
        <button
          type="button"
          class="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400/10 hover:text-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          @click="showWelcome = false">
          Hide
        </button>
      </div>

      <p v-if="error" class="mb-6 rounded-lg border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-300">
        {{ errorMessage }}
      </p>

      <div v-if="pending && !githubData" class="grid gap-8 md:grid-cols-[300px_minmax(0,1fr)]">
        <div class="h-72 animate-pulse rounded-xl bg-[#161b22]"></div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div v-for="item in 4" :key="item" class="h-36 animate-pulse rounded-lg bg-[#161b22]"></div>
        </div>
      </div>

      <div v-else-if="githubData" class="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside>
          <div class="relative mx-auto max-w-[300px] lg:mx-0">
            <img
              :src="githubData.profile.avatarUrl"
              :alt="githubData.profile.name"
              class="aspect-square w-full rounded-full border border-[#30363d] bg-[#161b22] object-cover" />
            <span
              class="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-[#30363d] bg-[#0d1117] text-xl"
              aria-label="Available">
              😃
            </span>
          </div>

          <div class="mt-5">
            <h1 class="text-2xl font-semibold leading-tight text-[#f0f3f6]">{{ githubData.profile.name }}</h1>
            <p class="mt-1 text-xl text-[#8b949e]">{{ githubData.profile.login }}</p>
          </div>

          <p v-if="githubData.profile.bio" class="mt-4 text-sm leading-6 text-[#c9d1d9]">
            {{ githubData.profile.bio }}
          </p>

          <NuxtLink
            :to="githubData.profile.profileUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 flex w-full items-center justify-center rounded-md border border-[#30363d] bg-[#21262d] px-4 py-2 text-sm font-semibold text-[#c9d1d9] transition hover:border-[#8b949e] hover:bg-[#30363d]">
            View GitHub profile
          </NuxtLink>

          <div class="mt-4 flex flex-wrap items-center gap-x-2 text-sm text-[#8b949e]">
            <span class="font-semibold text-[#c9d1d9]">{{ githubData.profile.followers }}</span>
            <span>followers</span>
            <span aria-hidden="true">·</span>
            <span class="font-semibold text-[#c9d1d9]">{{ githubData.profile.publicRepos }}</span>
            <span>repositories</span>
          </div>

          <div class="mt-5 border-t border-[#21262d] pt-5 text-sm text-[#8b949e]">
            <NuxtLink
              :to="githubData.profile.profileUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2 text-[#c9d1d9] hover:text-[#58a6ff]">
              <svg viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4" aria-hidden="true">
                <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25Zm-.75 3.5a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 1 1-2.83-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25Z" />
              </svg>
              {{ githubData.profile.profileUrl.replace('https://', '') }}
            </NuxtLink>
          </div>
        </aside>

        <section>
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-base font-semibold text-[#f0f3f6]">Repositories</h2>
            <span class="text-xs text-[#8b949e]">{{ githubData.repos.length }} public</span>
          </div>

          <div v-if="githubData.repos.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <RepositoryCard v-for="repo in githubData.repos" :key="repo.id" :repo="repo" />
          </div>
          <div v-else class="rounded-lg border border-[#30363d] p-8 text-center text-sm text-[#8b949e]">
            This GitHub account does not have any public repositories yet.
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { GithubProfileData } from '~~/shared/types/github';

definePageMeta({ middleware: 'auth' });

const refreshVersion = ref(0);
const showWelcome = ref(true);
const { user: authUser, logout: logoutAuth } = useDemoAuth();

const { data: githubData, pending, error, refresh } = await useFetch<GithubProfileData>('/api/github-profile', {
  key: 'github-profile',
  query: computed(() => ({ refresh: refreshVersion.value > 0 ? 'true' : 'false' })),
  server: true,
});

async function refreshGithub() {
  refreshVersion.value += 1;
  await refresh();
}

async function logout() {
  await logoutAuth();
}

const errorMessage = computed(() => {
  if (error.value?.statusCode === 502) return 'GitHub is temporarily unavailable. Please try again.';
  return 'Unable to load the GitHub profile.';
});
</script>

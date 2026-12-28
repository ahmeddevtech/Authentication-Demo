<template>
  <article
    class="group flex min-h-36 flex-col justify-between rounded-lg border border-[#30363d] bg-[#0d1117] p-4 transition hover:border-[#58a6ff]/60 hover:bg-[#11161d]">
    <div>
      <div class="flex items-start justify-between gap-3">
        <NuxtLink
          :to="repo.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-w-0 items-center gap-2 text-sm font-semibold text-[#58a6ff] hover:underline">
          <svg viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4 shrink-0 text-[#8b949e]" aria-hidden="true">
            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h7A2.5 2.5 0 0 1 14 2.5v11a.5.5 0 0 1-.777.416L10 12.101l-2.223 1.815a.5.5 0 0 1-.554 0L5 12.101l-3.223 1.815A.5.5 0 0 1 1 13.5v-11A2.5 2.5 0 0 1 3.5 0H4v1H3.5A1.5 1.5 0 0 0 2 2.5V12l2.723-1.531a.5.5 0 0 1 .554 0L7.5 12.284l2.223-1.815a.5.5 0 0 1 .554 0L13 12V2.5A1.5 1.5 0 0 0 11.5 1H5V0h6.5A2.5 2.5 0 0 1 14 2.5Z" />
          </svg>
          <span class="truncate">{{ repo.name }}</span>
        </NuxtLink>
        <span
          class="shrink-0 rounded-full border border-[#30363d] px-2 py-0.5 text-[11px] leading-4 text-[#8b949e]">
          Public
        </span>
      </div>

      <p v-if="repo.description" class="mt-3 line-clamp-2 text-xs leading-5 text-[#8b949e]">
        {{ repo.description }}
      </p>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#8b949e]">
      <span v-if="repo.language" class="flex items-center gap-1.5">
        <span :class="languageColor" class="h-3 w-3 rounded-full"></span>
        {{ repo.language }}
      </span>
      <span v-if="repo.stars" class="flex items-center gap-1">
        <svg viewBox="0 0 16 16" fill="currentColor" class="h-3.5 w-3.5" aria-hidden="true">
          <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.969.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.979a.75.75 0 0 1-1.088-.79l.72-4.194L.819 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.328.668A.75.75 0 0 1 8 .25Z" />
        </svg>
        {{ repo.stars }}
      </span>
      <span>Updated {{ formatDate(repo.updatedAt) }}</span>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { GithubRepo } from '~~/shared/types/github';

const props = defineProps<{ repo: GithubRepo }>();

const languageColor = computed(() => {
  const colors: Record<string, string> = {
    Vue: 'bg-[#41b883]',
    JavaScript: 'bg-[#f1e05a]',
    TypeScript: 'bg-[#3178c6]',
    Python: 'bg-[#3572A5]',
    'C++': 'bg-[#f34b7d]',
  };
  return colors[props.repo.language ?? ''] ?? 'bg-[#8b949e]';
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(value),
  );
}
</script>

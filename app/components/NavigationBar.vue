<template>
  <header class="sticky top-0 z-50 border-b border-[#21262d] bg-[#161b22]/95 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      <NuxtLink to="/" class="text-sm font-semibold text-[#f0f3f6] sm:text-base">
        Authentication Demo
      </NuxtLink>

      <div class="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          :disabled="refreshing"
          class="rounded-md px-3 py-2 text-sm text-[#c9d1d9] transition hover:bg-[#21262d] disabled:cursor-wait disabled:opacity-60"
          @click="$emit('refresh')">
          {{ refreshing ? 'Refreshing...' : 'Refresh' }}
        </button>
        <button
          type="button"
          class="hidden rounded-md px-3 py-2 text-sm text-[#c9d1d9] transition hover:bg-[#21262d] sm:block"
          @click="$emit('logout')">
          Logout
        </button>
        <div class="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-[#f0f3f6]">
          <span class="hidden max-w-28 truncate sm:inline">{{ displayName }}</span>
          <NuxtImg
            src="/profilePicture.png"
            :alt="`${displayName} profile`"
            class="h-8 w-8 rounded-full border border-[#30363d] object-cover" />
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  displayName: string;
  refreshing?: boolean;
}>();

defineEmits<{
  refresh: [];
  logout: [];
}>();
</script>

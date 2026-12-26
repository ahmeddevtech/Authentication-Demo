export default defineNuxtRouteMiddleware(async (to) => {
  const { user, fetchMe } = useDemoAuth();

  if (!user.value) {
    await fetchMe();
  }

  if (!user.value && to.path !== '/login') {
    return navigateTo('/login');
  }
});

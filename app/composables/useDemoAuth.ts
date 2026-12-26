export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export function useDemoAuth() {
  const user = useState<AuthUser | null>('demo-auth-user', () => null);
  const loading = useState<boolean>('demo-auth-loading', () => false);
  const requestFetch = useRequestFetch();

  async function fetchMe() {
    loading.value = true;
    try {
      const res = await requestFetch<{ user: AuthUser }>('/api/me');
      user.value = res.user;
    } catch {
      user.value = null;
    } finally {
      loading.value = false;
    }
  }

  async function signup(payload: { name: string; email: string; password: string }) {
    loading.value = true;
    try {
      const res = await $fetch<{ user: AuthUser }>('/api/signup', { method: 'POST', body: payload });
      user.value = res.user;
      return res.user;
    } finally {
      loading.value = false;
    }
  }

  async function login(payload: { email: string; password: string }) {
    loading.value = true;
    try {
      const res = await $fetch<{ user: AuthUser }>('/api/login', { method: 'POST', body: payload });
      user.value = res.user;
      return res.user;
    } finally {
      loading.value = false;
    }
  }

  async function logout() {
    loading.value = true;
    try {
      await $fetch('/api/logout', { method: 'POST' });
    } finally {
      user.value = null;
      loading.value = false;
      await navigateTo('/login');
    }
  }

  return { user, loading, fetchMe, signup, login, logout };
}

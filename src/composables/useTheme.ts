import { onMounted, ref, watch } from 'vue';

export type ThemePreference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'davidgrimason-cv-theme';

function applyTheme(pref: ThemePreference) {
  if (typeof document === 'undefined') return;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = pref === 'dark' || (pref === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);
}

export function useTheme() {
  const preference = ref<ThemePreference>('system');

  onMounted(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      preference.value = saved;
    }
    applyTheme(preference.value);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (preference.value === 'system') {
        applyTheme('system');
      }
    };
    media.addEventListener('change', onChange);
  });

  watch(preference, (next) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
    applyTheme(next);
  });

  function cycleTheme() {
    const order: readonly ThemePreference[] = ['light', 'dark', 'system'];
    const idx = order.indexOf(preference.value);
    preference.value = order[(idx + 1) % order.length] ?? 'system';
  }

  return {
    preference,
    cycleTheme,
  };
}

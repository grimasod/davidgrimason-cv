import { ref, watch } from 'vue';
import type { ViewMode } from '../types/profile';

function parseViewFromUrl(): ViewMode {
  if (typeof window === 'undefined') return 'cv';
  const param = new URLSearchParams(window.location.search).get('view');
  return param === 'resume' ? 'resume' : 'cv';
}

export function useViewMode() {
  const mode = ref<ViewMode>(parseViewFromUrl());

  watch(mode, (next) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('view', next);
    window.history.replaceState(null, '', url.toString());
  });

  function setMode(next: ViewMode) {
    mode.value = next;
  }

  return {
    mode,
    setMode,
  };
}

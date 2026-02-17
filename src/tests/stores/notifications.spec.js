import { setActivePinia, createPinia } from 'pinia';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useNotificationStore } from '@/stores/notifications';

describe('Store: notifications.js', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('posiada prawidłowy stan początkowy', () => {
    const store = useNotificationStore();
    
    expect(store.message).toBeNull();
    expect(store.type).toBe('success');
  });

  it('akcja notify() ustawia nową wiadomość i nadpisuje typ', () => {
    const store = useNotificationStore();
    
    store.notify('Wystąpił błąd!', 'error');

    expect(store.message).toBe('Wystąpił błąd!');
    expect(store.type).toBe('error');
  });

  it('automatycznie czyści wiadomość po 3 sekundach', () => {
    const store = useNotificationStore();
    
    store.notify('Zapisano pomyślnie');
    expect(store.message).toBe('Zapisano pomyślnie');

    vi.advanceTimersByTime(2999);
    expect(store.message).toBe('Zapisano pomyślnie');

    vi.advanceTimersByTime(1);
    
    expect(store.message).toBeNull();
  });
});
import { writable } from 'svelte/store';

export type Toast = { id: string; type?: 'success' | 'info' | 'error'; title: string; description?: string };

const toasts = writable<Toast[]>([]);

function push(t: Omit<Toast, 'id'>, ttl = 3000) {
  const id = Date.now().toString();
  const toast: Toast = { id, ...t };
  toasts.update(s => [toast, ...s]);
  setTimeout(() => { remove(id); }, ttl);
  return id;
}

function remove(id: string) {
  toasts.update(s => s.filter(t => t.id !== id));
}

function success(title: string, description?: string) { push({ type: 'success', title, description }); }
function info(title: string, description?: string) { push({ type: 'info', title, description }); }
function error(title: string, description?: string) { push({ type: 'error', title, description }); }

export const toastStore = {
  subscribe: toasts.subscribe,
  push,
  remove,
  success,
  info,
  error,
};

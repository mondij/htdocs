
import { writable } from 'svelte/store';
import { mockUser, mockActivity, mockDevices, mockPayments } from '$lib/data/mockUser';

export const userStore = writable(mockUser);
export const activityStore = writable(mockActivity);
export const devicesStore = writable(mockDevices);
export const paymentsStore = writable(mockPayments);

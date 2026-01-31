<script lang="ts">
  import Card from '$lib/components/ui/card/Card.svelte';
  import Button from '$lib/components/ui/button/Button.svelte';
  import Input from '$lib/components/ui/input/Input.svelte';
  import Label from '$lib/components/ui/label/Label.svelte';
  import { userStore, devicesStore, activityStore } from '$lib/stores/user';
  import { get } from 'svelte/store';
  import { onMount } from 'svelte';

  // password dialog state
  let showPasswordDialog = false;
  let oldPassword = '';
  let newPassword = '';
  let confirmPassword = '';
  let pwErrors: Record<string,string> = {};

  import { toastStore } from '$lib/stores/toast';

  // 2FA toggle
  function toggle2FA() {
    userStore.update(u => ({ ...u, twoFactorEnabled: !('twoFactorEnabled' in u ? (u as any).twoFactorEnabled : false) }));
    const enabled = !!(get(userStore) as any).twoFactorEnabled;
    activityStore.update(a => [{ id: Date.now().toString(), type: '2fa', description: enabled ? 'Enabled two-factor authentication' : 'Disabled two-factor authentication', timestamp: new Date() }, ...a]);
    toastStore.success(`Two-factor ${enabled ? 'enabled' : 'disabled'}`);
  }

  function validatePassword() {
    pwErrors = {};
    if (!newPassword.trim()) pwErrors.newPassword = 'New password is required';
    if (newPassword !== confirmPassword) pwErrors.confirmPassword = 'Passwords do not match';
    return Object.keys(pwErrors).length === 0;
  }

  function savePassword() {
    if (!validatePassword()) return;
    // No real password check — this is local only
    userStore.update(u => ({ ...u, lastPasswordChange: new Date().toISOString() } as any));
    activityStore.update(a => [{ id: Date.now().toString(), type: 'password_change', description: 'Password changed', timestamp: new Date() }, ...a]);
    showPasswordDialog = false;
    oldPassword = newPassword = confirmPassword = '';
    toastStore.success('Password changed');
  }

  // devices
  function signOutDevice(id: string) {
    devicesStore.update(ds => ds.filter(d => d.id !== id));
    activityStore.update(a => [{ id: Date.now().toString(), type: 'device_sign_out', description: `Signed out device ${id}`, timestamp: new Date() }, ...a]);
    toastStore.success('Device signed out');
  }

  // recent security activity (5 most recent)
  $: recentSecurity = get(activityStore)
    .slice()
    .sort((a,b) => +new Date(b.timestamp) - +new Date(a.timestamp))
    .slice(0,5);

  // helper: format date
  function fmtDate(d: string | Date | undefined) {
    if (!d) return 'Never';
    const date = typeof d === 'string' ? new Date(d) : d;
    return date.toLocaleString();
  }

  // icon for device type
  function deviceIcon(type: string) {
    if (type === 'mobile') return '📱';
    if (type === 'tablet') return '� tablet';
    return '🖥️';
  }

  // close dialog on escape
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') showPasswordDialog = false;
  }
  onMount(() => { window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); });
</script>

<section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
  <h1 class="text-2xl font-semibold">Security</h1>

  <Card title="Password">
    <div class="flex items-center justify-between">
      <div>
        <div class="text-sm text-card-foreground">Last changed: {fmtDate((get(userStore) as any).lastPasswordChange)}</div>
      </div>
      <div>
        <Button variant="primary" on:click={() => (showPasswordDialog = true)}>Change password</Button>
      </div>
    </div>

    <div slot="footer"></div>
  </Card>

  <Card title="Two-factor Authentication">
    <div class="flex items-center justify-between">
      <div>
        <div class="text-sm text-card-foreground">{('twoFactorEnabled' in get(userStore) && (get(userStore) as any).twoFactorEnabled) ? 'Enabled' : 'Disabled'}</div>
        <div class="text-xs text-muted-foreground">We recommend using 2FA for extra account protection.</div>
      </div>
      <div>
        <button class="inline-flex items-center px-3 py-2 rounded-md border bg-card" on:click={toggle2FA} aria-pressed={('twoFactorEnabled' in get(userStore) && (get(userStore) as any).twoFactorEnabled)}>
          Toggle
        </button>
      </div>
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Devices">
    <div class="space-y-3">
      {#each $devicesStore as device}
        <div class="flex items-center justify-between p-2 border rounded">
          <div class="flex items-center gap-3">
            <div class="text-2xl">{device.type === 'mobile' ? '📱' : device.type === 'tablet' ? '� tablet' : '🖥️'}</div>
            <div>
              <div class="font-medium">{device.name} {device.current ? '• This device' : ''}</div>
              <div class="text-xs text-slate-500">{device.location} — {new Date(device.lastActive).toLocaleString()}</div>
            </div>
          </div>
          <div>
            {#if device.current}
              <span class="text-xs text-green-600 font-medium">Current</span>
            {:else}
              <Button on:click={() => signOutDevice(device.id)}>Sign out</Button>
            {/if}
          </div>
        </div>
      {/each}
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Recent security activity">
    <ul class="space-y-3">
      {#each recentSecurity as act}
        <li>
          <div class="font-medium text-sm">{act.type}</div>
          <div class="text-xs text-slate-500">{act.description} — {new Date(act.timestamp).toLocaleString()}</div>
        </li>
      {/each}
    </ul>
    <div slot="footer"></div>
  </Card>

  <!-- password dialog -->
  {#if showPasswordDialog}
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      <button class="absolute inset-0 bg-black opacity-40" aria-label="Close" on:click={() => (showPasswordDialog = false)}></button>
      <div class="bg-card rounded-lg shadow-lg max-w-md w-full z-10 p-6">
        <h2 class="text-lg font-medium mb-4">Change password</h2>
        <div class="space-y-3">
          <div>
            <Label forId="oldPassword">Old password</Label>
            <Input id="oldPassword" type="password" bind:value={oldPassword} />
          </div>
          <div>
            <Label forId="newPassword">New password</Label>
            <Input id="newPassword" type="password" bind:value={newPassword} />
            {#if pwErrors.newPassword}<div class="text-sm text-red-600 mt-1">{pwErrors.newPassword}</div>{/if}
          </div>
          <div>
            <Label forId="confirmPassword">Confirm password</Label>
            <Input id="confirmPassword" type="password" bind:value={confirmPassword} />
            {#if pwErrors.confirmPassword}<div class="text-sm text-red-600 mt-1">{pwErrors.confirmPassword}</div>{/if}
          </div>
        </div>

        <div class="mt-4 flex justify-end space-x-2">
          <Button on:click={() => (showPasswordDialog = false)}>Cancel</Button>
          <Button variant="primary" on:click={savePassword}>Save</Button>
        </div>
      </div>
    </div>
  {/if}

</section>

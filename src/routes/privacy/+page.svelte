<script lang="ts">
  import Card from '$lib/components/ui/card/Card.svelte';
  import Button from '$lib/components/ui/button/Button.svelte';
  import Switch from '$lib/components/ui/switch/Switch.svelte';
  import { userStore } from '$lib/stores/user';
  import { get } from 'svelte/store';

  // local reactive copies bound to switches
  $: settings = get(userStore).privacySettings || {
    webAndAppActivity: false,
    locationHistory: false,
    youtubeHistory: false,
    adPersonalization: false,
  };

  function syncSetting<K extends keyof typeof settings>(key: K, val: boolean) {
    userStore.update(u => ({ ...u, privacySettings: { ...(u.privacySettings || {}), [key]: val } }));
    // reflect immediately
    settings = { ...(get(userStore).privacySettings || {}) };
  }

  function revokeApp(id: string) {
    userStore.update(u => ({ ...u, connectedApps: (u.connectedApps || []).filter(a => a.id !== id) }));
  }

  import { toastStore } from '$lib/stores/toast';

  function onRevoke(id: string, name: string) {
    revokeApp(id);
    toastStore.success(`${name} revoked`);
  }
</script>

<section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
  <h1 class="text-2xl font-semibold">Data & Privacy</h1>

  <Card title="Activity controls">
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <div class="font-medium">Web & App Activity</div>
          <div class="text-sm text-slate-500">Include your activity from apps and websites.</div>
        </div>
        <Switch checked={!!settings.webAndAppActivity} onToggle={(v) => syncSetting('webAndAppActivity', v)} ariaLabel="Web and app activity" />
      </div>

      <div class="flex items-center justify-between">
        <div>
          <div class="font-medium">Location History</div>
          <div class="text-sm text-slate-500">Save location data to your account.</div>
        </div>
        <Switch checked={!!settings.locationHistory} onToggle={(v) => syncSetting('locationHistory', v)} ariaLabel="Location history" />
      </div>

      <div class="flex items-center justify-between">
        <div>
          <div class="font-medium">YouTube History</div>
          <div class="text-sm text-slate-500">Store your YouTube watch history.</div>
        </div>
        <Switch checked={!!settings.youtubeHistory} onToggle={(v) => syncSetting('youtubeHistory', v)} ariaLabel="YouTube history" />
      </div>
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Connected apps">
    <div class="space-y-3">
      {#if $userStore.connectedApps && $userStore.connectedApps.length}
        {#each $userStore.connectedApps as app}
          <div class="flex items-center justify-between p-2 border rounded">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-muted rounded flex items-center justify-center">{app.icon || '🔗'}</div>
              <div>
                <div class="font-medium">{app.name}</div>
                <div class="text-xs text-slate-500">{app.permissions}</div>
              </div>
            </div>
            <div>
              <Button on:click={() => onRevoke(app.id, app.name)}>Revoke</Button>
            </div>
          </div>
        {/each}
      {:else}
        <div class="text-card-foreground">No connected apps</div>
      {/if}
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Ad personalization">
    <div class="flex items-center justify-between">
      <div>
        <div class="font-medium">Ad personalization</div>
        <div class="text-sm text-slate-500">Personalize ads based on your activity.</div>
      </div>
      <Switch checked={!!settings.adPersonalization} onToggle={(v) => syncSetting('adPersonalization', v)} ariaLabel="Ad personalization" />
    </div>
    <div slot="footer"></div>
  </Card>


</section>

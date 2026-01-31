<script lang="ts">
  import Card from '$lib/components/ui/card/Card.svelte';
  import Button from '$lib/components/ui/button/Button.svelte';
  import { userStore, activityStore } from '$lib/stores/user';
  import { derived } from 'svelte/store';

  // Profile completeness calculation
  const completeness = derived(userStore, ($user) => {
    const checks = [
      !!$user.firstName,
      !!$user.lastName,
      !!$user.email,
      !!$user.avatar,
      !!$user.birthday,
      !!$user.gender,
      !!($user.phones && $user.phones.some(p => p.primary)),
      !!($user.addresses && $user.addresses.some(a => a.primary)),
    ];
    const filled = checks.filter(Boolean).length;
    return Math.round((filled / checks.length) * 100);
  });

  // 2FA status (defaults to false if not present)
  const twoFactor = derived(userStore, ($user) => {
    return 'twoFactorEnabled' in $user ? !!(($user as any).twoFactorEnabled) : false;
  });

  // Recent activity (3 most recent)
  const recentActivity = derived(activityStore, ($activity) => {
    return [...$activity]
      .sort((a,b) => +new Date(b.timestamp) - +new Date(a.timestamp))
      .slice(0,3);
  });
</script>

<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div class="flex items-center justify-between mb-6">
    <h1 class="text-2xl font-semibold">Welcome back, {$userStore.firstName}!</h1>
  </div>

  <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    <Card title="Profile Completeness">
      <div class="text-4xl font-bold">{$completeness}%</div>
      <div class="text-sm text-slate-500 mt-2">Complete your profile to unlock more features.</div>
      <div slot="footer">
        <Button href="/personal-info" variant="primary">Update profile</Button>
      </div>
    </Card>

    <Card title="Security Checkup">
      <div class="text-lg">{ $twoFactor ? 'Two-factor enabled' : 'Two-factor not enabled' }</div>
      <div class="text-sm text-slate-500 mt-2">We recommend enabling 2FA for better protection.</div>
      <div slot="footer">
        <Button href="/security">Manage security</Button>
      </div>
    </Card>

    <Card title="Privacy Settings">
      <div class="text-sm text-card-foreground">Review your privacy settings and data controls.</div>      <div slot="footer">
        <Button href="/privacy">Privacy settings</Button>
      </div>
    </Card>

    <Card title="Recent Activity">
      <ul class="space-y-3">
        {#each $recentActivity as act}
          <li>
            <div class="font-medium text-sm">{act.type}</div>
            <div class="text-xs text-slate-500">{act.description} — {new Date(act.timestamp).toLocaleString()}</div>
          </li>
        {/each}
      </ul>
      <div slot="footer">
        <Button href="/activity">See all activity</Button>
      </div>
    </Card>
  </div>
</section>

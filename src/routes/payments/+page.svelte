<script lang="ts">
  import Card from '$lib/components/ui/card/Card.svelte';
  import Button from '$lib/components/ui/button/Button.svelte';
  import Input from '$lib/components/ui/input/Input.svelte';
  import Label from '$lib/components/ui/label/Label.svelte';
  import { paymentsStore, activityStore } from '$lib/stores/user';
  import { get } from 'svelte/store';
  import { onMount } from 'svelte';

  // Add payment dialog state
  let showAddDialog = false;
  let cardNumber = '';
  let cardName = '';
  // keep as strings for binding, parse to numbers on submit
  let expiryMonth: string = '';
  let expiryYear: string = '';
  let addErrors: Record<string,string> = {};

  import { toastStore } from '$lib/stores/toast';

  function detectBrand(num: string) {
    if (num.startsWith('4')) return 'Visa';
    if (num.startsWith('5')) return 'Mastercard';
    if (num.startsWith('3')) return 'Amex';
    return 'Card';
  }

  function validateAdd() {
    addErrors = {};
    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 12) addErrors.cardNumber = 'Card number is too short';
    if (!cardName.trim()) addErrors.cardName = 'Name is required';
    const m = parseInt(expiryMonth || '', 10);
    const y = parseInt(expiryYear || '', 10);
    if (!m || m < 1 || m > 12) addErrors.expiryMonth = 'Invalid month';
    if (!y || y < new Date().getFullYear()) addErrors.expiryYear = 'Invalid year';
    return Object.keys(addErrors).length === 0;
  }

  function addPayment() {
    if (!validateAdd()) return;
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4);
    const brand = detectBrand(digits);
    const m = { id: Date.now().toString(), type: 'card' as const, last4, brand, expiryMonth: parseInt(expiryMonth, 10), expiryYear: parseInt(expiryYear, 10) };

    paymentsStore.update(ps => [m, ...ps]);
    activityStore.update(a => [{ id: Date.now().toString(), type: 'payment_added', description: `Added ${brand} •••• ${last4}`, timestamp: new Date() }, ...a]);
    showAddDialog = false;
    cardNumber = ''; cardName = ''; expiryMonth = ''; expiryYear = '';
    toastStore.success('Payment method added');
  }

  function removePayment(id: string) {
    paymentsStore.update(ps => ps.filter(p => p.id !== id));
    activityStore.update(a => [{ id: Date.now().toString(), type: 'payment_removed', description: `Removed payment ${id}`, timestamp: new Date() }, ...a]);
    toastStore.success('Payment method removed');
  }

  // mock subscriptions
  const subscriptions = [
    { id: 's1', name: 'Pro Plan', price: '$9/mo', renewal: '2026-03-01' },
    { id: 's2', name: 'Cloud Storage 1TB', price: '$2.99/mo', renewal: '2026-02-15' },
    { id: 's3', name: 'Photo Backup', price: '$1.99/mo', renewal: '2026-04-20' },
  ];

  // mock purchase history
  const purchases = [
    { id: 'p1', date: '2025-12-01', item: 'Pro Plan (annual)', amount: '$90.00' },
    { id: 'p2', date: '2025-10-11', item: 'Storage add-on', amount: '$2.99' },
    { id: 'p3', date: '2025-08-05', item: 'One-time image credits', amount: '$4.00' },
  ];

  // close modal on escape
  function onKey(e: KeyboardEvent) { if (e.key === 'Escape') showAddDialog = false; }
  onMount(() => { window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); });
</script>

<section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
  <div class="flex items-center justify-between">
    <h1 class="text-2xl font-semibold">Payments</h1>
    <Button variant="primary" on:click={() => showAddDialog = true}>Add payment method</Button>
  </div>

  <Card title="Payment methods">
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {#each $paymentsStore as p}
        <div class="border rounded p-4 bg-card text-card-foreground">
          <div class="flex items-center justify-between">
            <div>
              <div class="font-medium">{p.brand} •••• {p.last4}</div>
              <div class="text-sm text-muted-foreground">Expires {p.expiryMonth}/{p.expiryYear}</div>
            </div>
            <div>
              <Button on:click={() => removePayment(p.id)}>Remove</Button>
            </div>
          </div>
        </div>
      {/each}
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Subscriptions">
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {#each subscriptions as s}
        <div class="border rounded p-4 bg-white">
          <div class="font-medium">{s.name}</div>
          <div class="text-sm text-slate-500">{s.price} • Renews {s.renewal}</div>
        </div>
      {/each}
    </div>
    <div slot="footer"></div>
  </Card>

  <Card title="Purchase history">
    <div class="overflow-auto">
      <table class="min-w-full text-sm">
        <thead>
          <tr class="text-left text-xs text-slate-500 border-b">
            <th class="py-2">Date</th>
            <th class="py-2">Item</th>
            <th class="py-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {#each purchases as p}
            <tr class="border-b">
              <td class="py-2">{p.date}</td>
              <td class="py-2">{p.item}</td>
              <td class="py-2">{p.amount}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <div slot="footer"></div>
  </Card>

  {#if showAddDialog}
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      <button class="absolute inset-0 bg-black opacity-40" aria-label="Close" on:click={() => (showAddDialog = false)}></button>
      <div class="bg-card rounded-lg shadow-lg max-w-md w-full z-10 p-6">
        <h2 class="text-lg font-medium mb-4">Add payment method</h2>
        <div class="space-y-3">
          <div>
            <Label forId="cardNumber">Card number</Label>
            <Input id="cardNumber" bind:value={cardNumber} />
            {#if addErrors.cardNumber}<div class="text-sm text-red-600 mt-1">{addErrors.cardNumber}</div>{/if}
          </div>
          <div>
            <Label forId="cardName">Name on card</Label>
            <Input id="cardName" bind:value={cardName} />
            {#if addErrors.cardName}<div class="text-sm text-red-600 mt-1">{addErrors.cardName}</div>{/if}
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <Label forId="expiryMonth">Expiry month</Label>
              <Input id="expiryMonth" type="number" bind:value={expiryMonth} />
              {#if addErrors.expiryMonth}<div class="text-sm text-red-600 mt-1">{addErrors.expiryMonth}</div>{/if}
            </div>
            <div>
              <Label forId="expiryYear">Expiry year</Label>
              <Input id="expiryYear" type="number" bind:value={expiryYear} />
              {#if addErrors.expiryYear}<div class="text-sm text-red-600 mt-1">{addErrors.expiryYear}</div>{/if}
            </div>
          </div>
        </div>

        <div class="mt-4 flex justify-end space-x-2">
          <Button on:click={() => (showAddDialog = false)}>Cancel</Button>
          <Button variant="primary" on:click={addPayment}>Add</Button>
        </div>
      </div>
    </div>
  {/if}


</section>

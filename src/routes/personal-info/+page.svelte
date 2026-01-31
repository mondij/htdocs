<script lang="ts">
  import { userStore } from '$lib/stores/user';
  import { get } from 'svelte/store';
  import Button from '$lib/components/ui/button/Button.svelte';
  import Input from '$lib/components/ui/input/Input.svelte';
  import Label from '$lib/components/ui/label/Label.svelte';
  import { onMount } from 'svelte';

  // local editing state
  let editing: { name: boolean; email: boolean; phone: boolean; address: boolean } = {
    name: false,
    email: false,
    phone: false,
    address: false,
  };

  // local form copies
  let nameForm = { firstName: '', lastName: '' };
  let emailForm = { email: '' };
  let phoneForm: { id: string; number: string; type: 'mobile' | 'home' | 'work' } = { id: '', number: '', type: 'mobile' };
  let addressForm = { id: '', street: '', city: '', state: '', zip: '' };

  // validation errors
  let errors: Record<string,string> = {};

  import { toastStore } from '$lib/stores/toast';

  // initialize forms from store when edit starts
  function editSection(section: 'name' | 'email' | 'phone' | 'address') {
    const user = get(userStore);
    if (section === 'name') {
      nameForm.firstName = user.firstName || '';
      nameForm.lastName = user.lastName || '';
    } else if (section === 'email') {
      emailForm.email = user.email || '';
    } else if (section === 'phone') {
      const p = (user.phones && user.phones.find(p => p.primary)) || user.phones && user.phones[0];
      if (p) {
        phoneForm = { id: p.id, number: p.number, type: p.type };
      } else {
        phoneForm = { id: Date.now().toString(), number: '', type: 'mobile' };
      }
    } else if (section === 'address') {
      const a = (user.addresses && user.addresses.find(a => a.primary)) || user.addresses && user.addresses[0];
      if (a) {
        addressForm = { id: a.id, street: a.street, city: a.city, state: a.state, zip: a.zip };
      } else {
        addressForm = { id: Date.now().toString(), street: '', city: '', state: '', zip: '' };
      }
    }
    editing[section] = true;
    errors = {};
  }

  function cancelSection(section: 'name' | 'email' | 'phone' | 'address') {
    editing[section] = false;
    errors = {};
  }

  function validateEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateName() {
    errors = {};
    if (!nameForm.firstName.trim()) errors.firstName = 'First name is required';
    if (!nameForm.lastName.trim()) errors.lastName = 'Last name is required';
    return Object.keys(errors).length === 0;
  }

  function validateEmailForm() {
    errors = {};
    if (!emailForm.email.trim()) errors.email = 'Email is required';
    else if (!validateEmail(emailForm.email)) errors.email = 'Email is invalid';
    return Object.keys(errors).length === 0;
  }

  function validatePhoneForm() {
    errors = {};
    if (!phoneForm.number.trim()) errors.phone = 'Phone number is required';
    return Object.keys(errors).length === 0;
  }

  function validateAddressForm() {
    errors = {};
    if (!addressForm.street.trim()) errors.street = 'Street is required';
    if (!addressForm.city.trim()) errors.city = 'City is required';
    if (!addressForm.state.trim()) errors.state = 'State is required';
    if (!addressForm.zip.trim()) errors.zip = 'ZIP is required';
    return Object.keys(errors).length === 0;
  }

  function saveName() {
    if (!validateName()) return;
    userStore.update(u => ({ ...u, firstName: nameForm.firstName.trim(), lastName: nameForm.lastName.trim() }));
    editing.name = false;
    toastStore.success('Name updated');
  }

  function saveEmail() {
    if (!validateEmailForm()) return;
    userStore.update(u => ({ ...u, email: emailForm.email.trim() }));
    editing.email = false;
    toastStore.success('Email updated');
  }

  function savePhone() {
    if (!validatePhoneForm()) return;
    userStore.update(u => {
      const phones = u.phones ? [...u.phones] : [];
      const idx = phones.findIndex(p => p.id === phoneForm.id);
      const updated = { id: phoneForm.id || Date.now().toString(), number: phoneForm.number.trim(), type: phoneForm.type, primary: true };
      // unset existing primary
      for (const p of phones) p.primary = false;
      if (idx >= 0) phones[idx] = updated;
      else phones.unshift(updated);
      return { ...u, phones };
    });
    editing.phone = false;
    toastStore.success('Phone updated');
  }

  $: primaryAddress = $userStore.addresses && $userStore.addresses.length ? ($userStore.addresses.find(a => a.primary) || $userStore.addresses[0]) : null;

  function saveAddress() {
    if (!validateAddressForm()) return;
    userStore.update(u => {
      const addresses = u.addresses ? [...u.addresses] : [];
      const idx = addresses.findIndex(a => a.id === addressForm.id);
      const updated = { id: addressForm.id || Date.now().toString(), street: addressForm.street.trim(), city: addressForm.city.trim(), state: addressForm.state.trim(), zip: addressForm.zip.trim(), primary: true };
      for (const a of addresses) a.primary = false;
      if (idx >= 0) addresses[idx] = updated;
      else addresses.unshift(updated);
      return { ...u, addresses };
    });
    editing.address = false;
    toastStore.success('Address updated');
  }
</script>

<section class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <h1 class="text-2xl font-semibold mb-6">Personal Info</h1>

  <!-- Name -->
  <div class="bg-card border rounded p-4 mb-4">
    <div class="flex items-start justify-between">
      <div>
        <h2 class="font-medium">Name</h2>
        {#if !editing.name}
          <div class="text-card-foreground">{$userStore.firstName} {$userStore.lastName}</div>
        {:else}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label forId="firstName">First name</Label>
              <Input id="firstName" bind:value={nameForm.firstName} />
              {#if errors.firstName}<div class="text-sm text-red-600 mt-1">{errors.firstName}</div>{/if}
            </div>
            <div>
              <Label forId="lastName">Last name</Label>
              <Input id="lastName" bind:value={nameForm.lastName} />
              {#if errors.lastName}<div class="text-sm text-red-600 mt-1">{errors.lastName}</div>{/if}
            </div>
          </div>
        {/if}
      </div>

      <div class="ml-4">
        {#if !editing.name}
          <Button on:click={() => editSection('name')}>Edit</Button>
        {:else}
          <div class="flex space-x-2">
            <Button variant="primary" on:click={saveName}>Save</Button>
            <Button on:click={() => cancelSection('name')}>Cancel</Button>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- Email -->
  <div class="bg-card border rounded p-4 mb-4">
    <div class="flex items-start justify-between">
      <div>
        <h2 class="font-medium">Email</h2>
        {#if !editing.email}
          <div class="text-card-foreground">{$userStore.email}</div>
        {:else}
          <div>
            <Label forId="email">Email</Label>
            <Input id="email" bind:value={emailForm.email} />
            {#if errors.email}<div class="text-sm text-red-600 mt-1">{errors.email}</div>{/if}
          </div>
        {/if}
      </div>

      <div class="ml-4">
        {#if !editing.email}
          <Button on:click={() => editSection('email')}>Edit</Button>
        {:else}
          <div class="flex space-x-2">
            <Button variant="primary" on:click={saveEmail}>Save</Button>
            <Button on:click={() => cancelSection('email')}>Cancel</Button>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- Phone -->
  <div class="bg-card border rounded p-4 mb-4">
    <div class="flex items-start justify-between">
      <div>
        <h2 class="font-medium">Phone</h2>
        {#if !editing.phone}
          {#if $userStore.phones && $userStore.phones.length}
            <div class="text-card-foreground">{($userStore.phones.find(p => p.primary) || $userStore.phones[0]).number}</div>
          {:else}
            <div class="text-card-foreground">No phone number</div>
          {/if}
        {:else}
          <div>
            <Label forId="phoneNumber">Phone number</Label>
            <Input id="phoneNumber" bind:value={phoneForm.number} />
            {#if errors.phone}<div class="text-sm text-red-600 mt-1">{errors.phone}</div>{/if}
          </div>
        {/if}
      </div>

      <div class="ml-4">
        {#if !editing.phone}
          <Button on:click={() => editSection('phone')}>Edit</Button>
        {:else}
          <div class="flex space-x-2">
            <Button variant="primary" on:click={savePhone}>Save</Button>
            <Button on:click={() => cancelSection('phone')}>Cancel</Button>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- Address -->
  <div class="bg-white border rounded p-4 mb-4">
    <div class="flex items-start justify-between">
      <div>
        <h2 class="font-medium">Address</h2>
        {#if !editing.address}
          {#if primaryAddress}
            <div class="text-slate-700">{primaryAddress.street}, {primaryAddress.city}, {primaryAddress.state} {primaryAddress.zip}</div>
          {:else}
            <div class="text-slate-700">No address</div>
          {/if}
        {:else}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label forId="street">Street</Label>
              <Input id="street" bind:value={addressForm.street} />
              {#if errors.street}<div class="text-sm text-red-600 mt-1">{errors.street}</div>{/if}
            </div>
            <div>
              <Label forId="city">City</Label>
              <Input id="city" bind:value={addressForm.city} />
              {#if errors.city}<div class="text-sm text-red-600 mt-1">{errors.city}</div>{/if}
            </div>
            <div>
              <Label forId="state">State</Label>
              <Input id="state" bind:value={addressForm.state} />
              {#if errors.state}<div class="text-sm text-red-600 mt-1">{errors.state}</div>{/if}
            </div>
            <div>
              <Label forId="zip">ZIP</Label>
              <Input id="zip" bind:value={addressForm.zip} />
              {#if errors.zip}<div class="text-sm text-red-600 mt-1">{errors.zip}</div>{/if}
            </div>
          </div>
        {/if}
      </div>

      <div class="ml-4">
        {#if !editing.address}
          <Button on:click={() => editSection('address')}>Edit</Button>
        {:else}
          <div class="flex space-x-2">
            <Button variant="primary" on:click={saveAddress}>Save</Button>
            <Button on:click={() => cancelSection('address')}>Cancel</Button>
          </div>
        {/if}
      </div>
    </div>
  </div>

</section>

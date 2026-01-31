# Google Account Dashboard Clone - Project Specification

## Project Overview
Build a modern, responsive user account dashboard inspired by accounts.google.com using SvelteKit, Tailwind CSS, and shadcn-svelte components. The application is client-side rendered (CSR) — all state, form interactions, and UI updates are handled entirely in the browser with no server round-trips.

## Tech Stack
- **Framework**: SvelteKit (adapter-auto, client-side rendered)
- **Styling**: Tailwind CSS
- **Component Library**: shadcn-svelte
- **Rendering**: Client-Side Rendering (CSR)
- **State Management**: Svelte stores for global user state
- **TypeScript**: Required for type safety

## Key Features

### 1. Layout Structure
- **Header**
  - Google-style logo/branding
  - User profile avatar (top-right)
  - Navigation menu icon (mobile)
  - Search functionality (optional)

- **Sidebar Navigation** (Desktop)
  - Home / Overview
  - Personal Info
  - Data & Privacy
  - Security
  - People & Sharing
  - Payments & Subscriptions
  - Active navigation indicator
  - Collapsible sections

- **Mobile Navigation**
  - Hamburger menu
  - Slide-out drawer
  - Bottom navigation bar (alternative)

### 2. Dashboard Pages

#### Home/Overview Page
- Welcome message with user name
- Quick access cards:
  - Profile completion status
  - Security checkup
  - Privacy settings
  - Recent activity
- Grid layout (responsive: 1 col mobile, 2-3 cols desktop)
- Action buttons for common tasks

#### Personal Info Page
- Profile photo upload/edit
- Basic information section:
  - Name (first, middle, last)
  - Birthday
  - Gender
  - Email addresses (primary + alternates)
  - Phone numbers
  - Recovery email/phone
- Address information
- Edit mode with inline forms
- Save/Cancel buttons

#### Security Page
- Password section
  - Last changed date
  - Change password button
- Two-factor authentication
  - Status indicator
  - Setup/manage options
- Recent security activity
  - Login history
  - Device list with location
  - Sign out other devices option
- Security checkup card

#### Data & Privacy Page
- Data download section
- Activity controls:
  - Web & App Activity
  - Location History
  - YouTube History
- Privacy settings toggles
- Ad personalization settings
- Connected apps & services list

#### Payments & Subscriptions
- Payment methods list (cards, bank accounts)
- Active subscriptions grid
- Purchase history table
- Add payment method button

### 3. Component Requirements

#### Core Components (shadcn-svelte)
- `Button` - Primary, secondary, ghost variants
- `Card` - For section containers
- `Avatar` - User profile images
- `Badge` - Status indicators
- `Switch` - Toggle settings
- `Input` - Form fields
- `Label` - Form labels
- `Separator` - Visual dividers
- `Dialog` - Modals for editing
- `DropdownMenu` - User menu, options
- `Sheet` - Mobile sidebar
- `Tabs` - Sectioned content
- `Table` - Data lists
- `Alert` - Notifications

#### Custom Components to Build
- `SettingRow` - Reusable setting item with label, description, action
- `SecurityDevice` - Device card with icon, name, location, last active
- `QuickActionCard` - Dashboard action cards
- `InfoSection` - Collapsible info sections with edit functionality
- `ActivityItem` - Timeline-style activity entries
- `PaymentMethod` - Credit card display component

### 4. Design System

#### Color Palette (Google-inspired)
```css
/* Primary */
--primary: 217 91% 60%; /* Google Blue #4285f4 */
--primary-foreground: 0 0% 100%;

/* Secondary */
--secondary: 142 76% 36%; /* Google Green #34a853 */

/* Destructive */
--destructive: 0 84% 60%; /* Google Red #ea4335 */

/* Warning */
--warning: 45 100% 51%; /* Google Yellow #fbbc04 */

/* Neutral */
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
--muted: 210 40% 96.1%;
--muted-foreground: 215.4 16.3% 46.9%;
--border: 214.3 31.8% 91.4%;
```

#### Typography
- Font family: 'Google Sans', 'Roboto', system-ui, sans-serif
- Headings: Bold, larger sizes
- Body: Regular, 14-16px
- Captions: 12-14px, muted color

#### Spacing
- Consistent padding: 16px, 24px, 32px
- Card gaps: 16px
- Section margins: 24px-48px

#### Borders & Shadows
- Subtle borders: 1px solid border-color
- Card shadows: Soft, elevation-based
- Hover states: Slight shadow increase

### 5. Responsive Design

#### Breakpoints
- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md, lg)
- Desktop: > 1024px (xl, 2xl)

#### Mobile Adaptations
- Stack cards vertically
- Full-width sections
- Bottom or hamburger navigation
- Simplified headers
- Touch-friendly targets (min 44px)

#### Desktop Features
- Persistent sidebar
- Multi-column layouts
- Hover states
- More detailed information display

### 6. Client-Side Rendering Setup

#### SvelteKit Configuration
```javascript
// svelte.config.js
import adapter from '@sveltejs/adapter-auto';

export default {
  kit: {
    adapter: adapter()
  }
};
```

#### Forcing CSR on All Routes
Every route opts out of SSR so the app renders entirely in the browser. This is set once at the layout level — no per-page config needed.

```javascript
// src/routes/+layout.server.js  (or +layout.js)
export const ssr = false;
```

#### State Management with Svelte Stores
All user data lives in a writable Svelte store. Components read from and write to the store directly — no API calls, no server state. The store is initialized with mock data on app load and acts as the single source of truth across all pages.

```typescript
// src/lib/stores/user.ts
import { writable } from 'svelte/store';
import { mockUser } from '$lib/data/mockUser';

export const userStore = writable(mockUser);
```

#### Client-Side Form Handling
- Forms are handled with `on:submit|preventDefault`
- Validation runs in-browser using standard HTML5 constraints plus custom logic
- On "Save", the store is updated directly — no network request
- Toast notifications confirm successful updates

### 7. Mock Data Structure

```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  birthday?: string;
  gender?: string;
  phones: Phone[];
  addresses: Address[];
}

interface SecurityDevice {
  id: string;
  name: string;
  type: 'desktop' | 'mobile' | 'tablet';
  location: string;
  lastActive: Date;
  current: boolean;
}

interface Activity {
  id: string;
  type: string;
  description: string;
  timestamp: Date;
  ip?: string;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank';
  last4: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}
```

### 8. Project Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── ui/           # shadcn components
│   │   ├── layout/
│   │   │   ├── Header.svelte
│   │   │   ├── Sidebar.svelte
│   │   │   └── MobileNav.svelte
│   │   ├── dashboard/
│   │   │   ├── QuickActionCard.svelte
│   │   │   ├── SettingRow.svelte
│   │   │   ├── SecurityDevice.svelte
│   │   │   └── ActivityItem.svelte
│   │   └── forms/
│   │       ├── PersonalInfoForm.svelte
│   │       └── PasswordChangeForm.svelte
│   ├── data/
│   │   └── mockUser.ts
│   ├── stores/
│   │   └── user.ts
│   └── utils/
│       └── formatting.ts
├── routes/
│   ├── +layout.svelte   # Main layout with header/sidebar
│   ├── +page.svelte     # Dashboard home
│   ├── personal-info/
│   │   └── +page.svelte
│   ├── security/
│   │   └── +page.svelte
│   ├── privacy/
│   │   └── +page.svelte
│   └── payments/
│       └── +page.svelte
├── app.html
├── app.css              # Tailwind imports + custom styles
└── app.d.ts
```

### 9. Implementation Phases

#### Phase 1: Project Setup
1. Initialize SvelteKit project with TypeScript
2. Install and configure Tailwind CSS
3. Set up shadcn-svelte
4. Configure adapter-auto and disable SSR at the layout level (`ssr = false`)
5. Initialize Svelte stores with mock data
6. Create base layout structure

#### Phase 2: Core Layout
1. Build Header component
2. Build Sidebar navigation
3. Build Mobile navigation
4. Create main layout with routing
5. Add responsive behavior

#### Phase 3: Dashboard Pages
1. Create home/overview page
2. Build personal info page
3. Build security page
4. Build privacy page
5. Build payments page

#### Phase 4: Components & Interactivity
1. Implement all custom components
2. Add form validation
3. Add edit/save functionality (client-side)
4. Add modal dialogs
5. Polish animations and transitions

#### Phase 5: Polish & Build
1. Add loading/skeleton states for initial render
2. Implement proper error handling and edge cases
3. Optimize for accessibility (ARIA labels, keyboard nav)
4. Test responsive design across breakpoints
5. Build and verify all routes render correctly client-side

### 10. Accessibility Requirements
- Semantic HTML throughout
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Color contrast compliance (WCAG AA minimum)
- Skip to content link

### 11. Performance Targets
- Lighthouse score: 85+ (note: CSR apps score lower on FCP by nature — focus on TTI and TBT)
- Time to Interactive: < 3s
- Total Blocking Time: < 200ms
- Bundle size: Keep initial JS payload under 200KB (gzipped)
- Lazy-load route components where possible using dynamic imports

### 12. Development Commands
```bash
# Install dependencies
npm install

# Development server (runs with CSR)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

### 13. Key Design Principles
1. **Clarity**: Clear labels, obvious actions
2. **Consistency**: Reuse patterns, maintain spacing
3. **Efficiency**: Minimize clicks to accomplish tasks
4. **Trustworthy**: Professional appearance, secure feel
5. **Responsive**: Seamless experience across devices

### 14. Nice-to-Have Features
- Dark mode toggle
- Locale/language switching
- Animated page transitions
- Skeleton loaders
- Toast notifications for actions
- Search functionality
- Export/download data options

---

## Getting Started

1. Initialize SvelteKit: `npm create svelte@latest`
2. Choose: Skeleton project, TypeScript, ESLint, Prettier
3. Install Tailwind: `npx svelte-add@latest tailwindcss`
4. Install shadcn-svelte: Follow docs at shadcn-svelte.com
5. Disable SSR at the root layout level: export `ssr = false` in `+layout.js`
6. Wire up Svelte stores with mock data
7. Start coding from the layout outward

## Success Criteria
- ✅ All pages render and navigate client-side with no full page reloads
- ✅ All state updates (forms, toggles, edits) reflect immediately in the UI via stores
- ✅ Responsive design works on mobile, tablet, desktop
- ✅ Navigation is intuitive and accessible
- ✅ Forms have proper client-side validation
- ✅ Design closely matches Google Account aesthetic
- ✅ Build completes without errors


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
  // privacy & app connections
  privacySettings?: {
    webAndAppActivity?: boolean;
    locationHistory?: boolean;
    youtubeHistory?: boolean;
    adPersonalization?: boolean;
  };
  connectedApps?: ConnectedApp[];
}

interface ConnectedApp {
  id: string;
  name: string;
  permissions: string;
  icon?: string;
}

interface Phone {
  id: string;
  number: string;
  type: 'home' | 'work' | 'mobile';
  primary: boolean;
}

interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  primary: boolean;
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
  id:string;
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

export const mockUser: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  birthday: '1990-01-01',
  gender: 'male',
  phones: [
    {
      id: '1',
      number: '123-456-7890',
      type: 'mobile',
      primary: true,
    },
    {
      id: '2',
      number: '098-765-4321',
      type: 'work',
      primary: false,
    },
  ],
  addresses: [
    {
      id: '1',
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '12345',
      primary: true,
    },
  ],
  privacySettings: {
    webAndAppActivity: true,
    locationHistory: false,
    youtubeHistory: false,
    adPersonalization: true,
  },
  connectedApps: [
    { id: 'a1', name: 'Spreadsheet Pro', permissions: 'View and edit spreadsheets', icon: '' },
    { id: 'a2', name: 'PhotoShare', permissions: 'Access photos and media', icon: '' },
  ],
};

export const mockDevices: SecurityDevice[] = [
    {
        id: '1',
        name: 'Chrome on Mac OS X',
        type: 'desktop',
        location: 'New York, NY',
        lastActive: new Date('2024-07-29T10:00:00Z'),
        current: true,
    },
    {
        id: '2',
        name: 'iPhone',
        type: 'mobile',
        location: 'New York, NY',
        lastActive: new Date('2024-07-29T09:00:00Z'),
        current: false,
    },
];

export const mockActivity: Activity[] = [
    {
        id: '1',
        type: 'login',
        description: 'Logged in from Chrome on Mac OS X',
        timestamp: new Date('2024-07-29T10:00:00Z'),
        ip: '192.168.1.1',
    },
    {
        id: '2',
        type: 'password_change',
        description: 'Password changed',
        timestamp: new Date('2024-07-20T11:00:00Z'),
    },
];

export const mockPayments: PaymentMethod[] = [
    {
        id: '1',
        type: 'card',
        last4: '1234',
        brand: 'Visa',
        expiryMonth: 12,
        expiryYear: 2025,
    },
];

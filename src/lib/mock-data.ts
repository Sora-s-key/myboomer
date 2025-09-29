import type { User, Room } from './types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    firstName: 'Alex',
    lastName: 'Doe',
    email: 'alex@example.com',
    dateOfBirth: '1995-05-20',
    displayName: 'AlexD',
    zipCode: '94103',
    interests: {
      freeText:
        'Passionate about retro gaming, synthwave music, and exploring new coffee shops in the city. Always down for a good sci-fi movie marathon.',
      list: ['Gaming', 'Music', 'Movies', 'Food'],
    },
    avatarUrl: 'https://picsum.photos/seed/1/200/200',
    joinedAt: '2024-01-15',
    isPremium: true,
    socialScoreEnabled: true,
    endorsements: {
      Royalty: 5,
      Comedy: 12,
      Stylish: 3,
      Brave: 7,
    },
  },
  {
    id: 'user-2',
    firstName: 'Brenda',
    lastName: 'Smith',
    email: 'brenda@example.com',
    dateOfBirth: '1998-11-02',
    displayName: 'B-Smith',
    zipCode: '10001',
    interests: {
      freeText: 'Big into indie films, street art, and sustainable fashion.',
      list: ['Movies', 'Art & Design'],
    },
    avatarUrl: 'https://picsum.photos/seed/2/200/200',
    joinedAt: '2024-03-22',
    isPremium: false,
    socialScoreEnabled: false,
    endorsements: {
      Royalty: 1,
      Comedy: 2,
      Stylish: 8,
      Brave: 1,
    },
  },
  {
    id: 'user-3',
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charlie@example.com',
    dateOfBirth: '2001-08-10',
    displayName: 'ChuckB',
    zipCode: '60611',
    interests: {
      freeText: 'Just a dude who loves sports and grilling.',
      list: ['Sports', 'Food'],
    },
    avatarUrl: 'https://picsum.photos/seed/3/200/200',
    joinedAt: '2023-12-30',
    isPremium: false,
    socialScoreEnabled: false,
    endorsements: {
      Royalty: 0,
      Comedy: 20,
      Stylish: 0,
      Brave: 15,
    },
  },
];

// In-memory store for simulation
export const serverState = {
  users: new Map<string, User>(mockUsers.map(u => [u.id, u])),
  rooms: new Map<string, Room>(),
  queue: [] as string[],
};

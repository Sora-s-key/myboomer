export type Badge = 'Royalty' | 'Comedy' | 'Stylish' | 'Brave';

export type Endorsements = {
  [key in Badge]: number;
};

export const interestsList = [
  'Technology',
  'Movies',
  'Music',
  'Art & Design',
  'Gaming',
  'Travel',
  'Food',
  'Sports',
] as const;
export type Interest = (typeof interestsList)[number];

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  displayName: string;
  zipCode: string;
  interests: {
    freeText: string;
    list: Interest[];
  };
  avatarUrl: string;
  joinedAt: string;
  isPremium: boolean;
  endorsements: Endorsements;
  socialScoreEnabled: boolean;
};

export type Room = {
  id: string;
  members: User[];
  createdAt: number; // Unix timestamp
  expiresAt: number; // Unix timestamp
  topic: string;
};

export type Message = {
  id: string;
  roomId: string;
  sender: Pick<User, 'id' | 'displayName' | 'avatarUrl' | 'isPremium'>;
  text: string;
  timestamp: number;
  type: 'public' | 'whisper';
  recipientId?: string;
};

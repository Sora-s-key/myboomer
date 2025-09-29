# **App Name**: Vortex Chat

## Core Features:

- Ephemeral Chatrooms: Chatrooms with a 120-second lifecycle, disbanding and re-queueing users automatically.
- Room Assignment: Server-side queueing system to assign users to existing rooms or create new rooms based on queue size (creationThreshold=3, maxRoomSize=10).
- User Authentication and Profiles: Sign-up with profile fields (first name, last name, email, date of birth, display name, zip code, interests), profile display, and editable display name/interests.
- Chat UI with Slash Commands: Real-time chat interface with member list, room timer, room ID display, and slash commands (/w, /mute, /ban). Displays topic of the day with LLM deciding if to update
- Endorsement Badges: Users can give each other Royalty, Comedy, Stylish, Brave badges; badges and counts shown on profile.
- Premium Subscription: Subscription using Stripe providing unlimited private messages, friend requests, create polls, premium badge, increased message limits, longer message length, ad-free experience, and optional moderation benefits. Social Score Toggle with the AI being a tool for decision-making
- Countdown Timer: Display a countdown timer on the chat page and profile page, indicating the remaining time before the room disbands.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) for a modern, bold feel.
- Background color: Dark gray (#303030) for a dark theme.
- Accent color: Electric indigo (#7B1FA2) for buttons, gradients, and emphasis.
- Body and headline font: 'Inter', a sans-serif font offering a modern, objective look for both headlines and body text.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use simple, outlined icons with a purple accent to maintain a clean and modern aesthetic.
- Employ rounded cards and soft shadows to create depth and a sense of approachability.
- Use subtle, smooth transitions and animations for UI elements to enhance user experience.
import type { Article } from '../types';

export const broArticles: Article[] = [
  {
    slug: 'getting-started-with-bro',
    title: 'Getting Started with Bro',
    summary:
      'Install Bro on Android or the web, understand updates and checksums, and send your first message, voice note and reaction.',
    productSlug: 'bro',
    categorySlug: 'bro-getting-started',
    readingTime: 8,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-17',
    order: 1,
    featured: true,
    keywords: ['install', 'apk', 'pwa', 'first message', 'voice note', 'reaction', 'update', 'github releases', 'checksum'],
    body: [
      {
        type: 'p',
        text: 'Bro is a dark, privacy-first messenger for conversations that feel closer. Voice notes, emoji reactions, groups and high-quality calls live in one place — with no algorithm deciding what you see.',
      },
      { type: 'h2', text: 'Get Bro on your device' },
      { type: 'h3', text: 'Android APK' },
      {
        type: 'steps',
        items: [
          { title: 'Open the downloads page', body: 'Go to **bro.omixsystems.store/downloads**.' },
          { title: 'Download the APK', body: 'Get the latest release; the SHA-256 checksum is shown beside it.' },
          { title: 'Allow the install', body: 'If Android asks, enable **Install unknown apps** for your browser.' },
          { title: 'Open and install', body: 'Launch the APK. Bro checks GitHub Releases for updates every six hours.' },
        ],
      },
      { type: 'h3', text: 'Web app (PWA)' },
      {
        type: 'ul',
        items: [
          'Open **bro.omixsystems.store** in a modern browser.',
          'No download is required — it is a Progressive Web App.',
          'Use **Add to Home Screen** for an app icon and a full-screen experience.',
          'Recent conversations and cached media remain available offline.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Verify APK downloads',
        text: 'Each GitHub release publishes a SHA-256 digest. Compare it with the downloaded file before installing to confirm the package has not been tampered with.',
      },
      { type: 'h2', text: 'How updates work' },
      {
        type: 'p',
        text: 'The Android app compares its version against the latest GitHub release tag every six hours. When a new version exists, you get an in-app prompt. Releases are tagged like `v1.4.5` and ship split APKs as release assets; downloads are verified against the published digest.',
      },
      { type: 'h2', text: 'Send your first message' },
      {
        type: 'steps',
        items: [
          { title: 'Start a chat', body: 'Open Bro, tap **Get Started** or the compose button, and search for a contact by name or phone number.' },
          { title: 'Type or talk', body: 'Enter text, or hold the microphone button to record a voice note.' },
          { title: 'Send', body: 'Tap send. Messages are delivered immediately when both devices are online.' },
          { title: 'React', body: 'Long-press a message (Android) or hover and choose the reaction button (web), then pick an emoji.' },
        ],
      },
      { type: 'h2', text: 'Record a voice note' },
      {
        type: 'ul',
        items: [
          'Hold the mic button, speak, and release to send.',
          'The note appears as a waveform so you can see its length.',
          'Tap play and use the speed control for **1×, 1.5× or 2×** playback.',
          'You can delete a voice note before the recipient opens it.',
        ],
      },
      { type: 'h2', text: 'React to a message' },
      {
        type: 'ol',
        items: [
          'Long-press the message on Android, or right-click / hover on web.',
          'Choose the reaction icon to open the emoji grid.',
          'Tap an emoji to react; reactions appear beneath the message.',
          'Tap a reaction to see who used it, or tap your own to remove it.',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'A note on privacy',
        text: 'Message content is end-to-end encrypted. Metadata such as contacts and timestamps is still processed to deliver the service. Read **Privacy & Security in Bro** for the complete model.',
      },
      { type: 'h2', text: 'Explore next' },
      {
        type: 'ul',
        items: [
          '**Messaging, Voice Notes & Media Sharing** for files, GIFs and formatting.',
          '**Group Chats & Circles** for polls, events and announcements.',
          '**Voice & Video Calls** for calls and screen sharing.',
          '**Discover Music & Content in Bro** to share tracks in chat.',
        ],
      },
    ],
  },
  {
    slug: 'bro-messaging',
    title: 'Messaging, Voice Notes & Media Sharing',
    summary:
      'Format text, record voice notes, react with emoji, share photos, videos, documents and GIFs, and understand encryption.',
    productSlug: 'bro',
    categorySlug: 'messaging',
    readingTime: 9,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-16',
    order: 1,
    keywords: ['messages', 'voice notes', 'reactions', 'photos', 'videos', 'documents', 'gifs', 'encryption', 'formatting', 'mentions'],
    body: [
      {
        type: 'p',
        text: 'Bro’s composer handles far more than plain text. This guide covers every message type, how reactions work, and what encryption does and does not cover.',
      },
      { type: 'h2', text: 'Text messages' },
      {
        type: 'ul',
        items: [
          '**Rich formatting** — bold, italic and inline code.',
          '**Automatic links** — URLs become tappable previews.',
          '**Code snippets** — wrap text in triple backticks for a monospace block.',
          '**@mentions** — mention someone in a group to notify them.',
        ],
      },
      { type: 'h2', text: 'Voice notes' },
      {
        type: 'checklist',
        items: [
          'Hold the mic to record; release to send.',
          'Waveform visualisation shows duration and playback progress.',
          'Playback speed cycles through 1×, 1.5× and 2×.',
          'Scrub through the waveform to replay a section.',
          'Delete before the recipient listens if you change your mind.',
          'Notes auto-download on Wi-Fi and cache for offline playback.',
        ],
      },
      { type: 'h2', text: 'Emoji reactions' },
      {
        type: 'p',
        text: 'Long-press a message on Android or use the reaction control on web. Reactions group beneath the bubble with a count; tap the count to see exactly who reacted, and tap your own emoji to remove it.',
      },
      { type: 'h2', text: 'Photos and videos' },
      {
        type: 'steps',
        items: [
          { title: 'Open the picker', body: 'Tap the camera or gallery button in the composer.' },
          { title: 'Capture or choose', body: 'Take a photo/video on the spot, or pick from the gallery.' },
          { title: 'Review and send', body: 'Media appears inline; videos are trimmed to the configured maximum length.' },
          { title: 'Save later', body: 'Long-press any received media to save it to your device.' },
        ],
      },
      { type: 'h2', text: 'Documents and files' },
      {
        type: 'p',
        text: 'Tap the attachment (+) button and choose **Document** to send PDFs, spreadsheets and other files. Bro generates a thumbnail for supported types, and recipients can preview or download. Files are stored in Supabase Storage with private access policies.',
      },
      { type: 'h2', text: 'GIFs' },
      {
        type: 'ul',
        items: [
          'Tap the GIF button in the composer.',
          'Search by keyword, or browse trending and recent GIFs.',
          'Tap a result to send — GIFs stream from Giphy.',
        ],
      },
      { type: 'h2', text: 'End-to-end encryption' },
      {
        type: 'p',
        text: 'Bro encrypts message content end to end, meaning only the participants can read it — not even the service operator. Encryption covers:',
      },
      {
        type: 'checklist',
        items: [
          'Text messages and group messages',
          'Voice notes',
          'Photos, videos and documents',
          'Call content (voice and video are peer-to-peer where possible)',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Read the precise model',
        text: 'Messages stored on Bro’s servers are not end-to-end encrypted at rest in every configuration, and metadata (who talks to whom and when) is retained to deliver the service. For infrastructure details including TURN and signaling, see the project README on GitHub (marvel-254/chat-app).',
      },
    ],
  },
  {
    slug: 'bro-groups-circles',
    title: 'Group Chats & Circles',
    summary:
      'Create groups, run real-time polls, schedule events with RSVPs, pin announcements, manage members and browse shared media.',
    productSlug: 'bro',
    categorySlug: 'groups-circles',
    readingTime: 8,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-15',
    order: 1,
    keywords: ['groups', 'circles', 'polls', 'events', 'rsvp', 'announcements', 'pinned', 'media', 'members', 'admin', '@all'],
    body: [
      {
        type: 'p',
        text: 'Groups and Circles give communities a shared space with structure — decisions, events, announcements and a common media library instead of a wall of messages.',
      },
      { type: 'h2', text: 'Create a group' },
      {
        type: 'steps',
        items: [
          { title: 'Start a new group', body: 'Tap compose or **New Group** in the chat list.' },
          { title: 'Add members', body: 'Search and select contacts to invite.' },
          { title: 'Name and brand it', body: 'Add a group name and optional photo.' },
          { title: 'Create', body: 'The group appears instantly and you become its first admin.' },
        ],
      },
      { type: 'h2', text: 'Make decisions with polls' },
      {
        type: 'ol',
        items: [
          'Tap the poll button in the group composer.',
          'Enter a question, such as “Where should we meet?”',
          'Add between 2 and 10 options.',
          'Choose a deadline or leave the poll open until manually closed.',
          'Members vote; results update in real time and votes are anonymous.',
          'Close the poll to reveal the final result and winning option.',
        ],
      },
      { type: 'h2', text: 'Events and announcements' },
      { type: 'h3', text: 'Schedule an event' },
      {
        type: 'ul',
        items: [
          'Tap the calendar icon in the composer.',
          'Add a title, date, time and optional description.',
          'Members can RSVP **Going**, **Maybe** or **Not going**.',
          'Everyone receives a reminder before the event.',
          'Events live in a dedicated tab at the top of the group.',
        ],
      },
      { type: 'h3', text: 'Pin an announcement' },
      {
        type: 'p',
        text: 'Admins can pin any message as an announcement. Pinned announcements stay at the top of the group so important updates are seen first. Only admins can pin; members can unpin their own messages.',
      },
      { type: 'h2', text: 'Shared media and files' },
      {
        type: 'p',
        text: 'Every photo, video and document shared in a group is collected automatically. Open the group’s media tab (or swipe up in the conversation) and filter by Photos, Videos or Documents. Long-press any item to save it. Shared files are stored in Supabase Storage with access policies scoped to the group.',
      },
      { type: 'h2', text: 'Manage members' },
      {
        type: 'checklist',
        items: [
          'Open the group by tapping its name.',
          'Under Members, add or remove people.',
          'Tap a member to change their role between Admin and Member.',
          'Mute noisy members when needed.',
          'Type @all in a message to notify every member — use sparingly in large groups.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Circle vs group?',
        text: 'Use a group for a focused set of people planning or deciding together. Use a Circle for a broader community with shared topics, events and media. The tools — polls, events, pins and media — work across both.',
      },
    ],
  },
  {
    slug: 'bro-voice-video-calls',
    title: 'Voice & Video Calls',
    summary:
      'Make HD voice and video calls over WebRTC, use picture-in-picture and screen sharing, and manage call history.',
    productSlug: 'bro',
    categorySlug: 'voice-video',
    readingTime: 7,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-14',
    order: 1,
    keywords: ['voice call', 'video call', 'webrtc', 'turn', 'screen share', 'picture in picture', 'call history', 'mute', 'camera'],
    body: [
      {
        type: 'p',
        text: 'Bro calls run over WebRTC, connecting peer-to-peer whenever the network allows and falling back to a TURN relay on restrictive networks. Calls are available anywhere you are signed in.',
      },
      { type: 'h2', text: 'Start a call' },
      {
        type: 'steps',
        items: [
          { title: 'Open a chat', body: 'Go to the conversation with the person you want to call.' },
          { title: 'Choose call type', body: 'Tap the phone icon for voice or the video icon for video.' },
          { title: 'Wait to connect', body: 'The call negotiates a direct connection, or relays through TURN if needed.' },
          { title: 'Use in-call controls', body: 'Mute, toggle speaker, switch cameras or share your screen.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Strict firewalls?',
        text: 'Some corporate and public networks block peer-to-peer traffic. Bro can use a TURN server to relay the call. Self-hosters can configure TURN in app settings; see the GitHub README for infrastructure details.',
      },
      { type: 'h2', text: 'Voice features' },
      {
        type: 'ul',
        items: [
          'Noise suppression for clearer audio.',
          'Adaptive quality that follows your connection.',
          'Picture-in-picture so you can keep chatting while talking.',
          'One-tap mute and speaker toggle.',
        ],
      },
      { type: 'h2', text: 'Video features' },
      {
        type: 'ul',
        items: [
          'HD video with automatic quality adjustment.',
          'Picture-in-picture keeps the call in a corner while you browse.',
          'Switch between front and rear cameras mid-call.',
          'Turn the camera off and continue voice-only.',
        ],
      },
      { type: 'h2', text: 'Share your screen (web)' },
      {
        type: 'ol',
        items: [
          'During a video call on the web app, tap the screen-share button.',
          'Choose your entire screen or a specific window/tab.',
          'The other participant sees your screen in place of the video feed.',
          'Tap **Stop Sharing** to return to camera video.',
        ],
      },
      { type: 'h2', text: 'Call history' },
      {
        type: 'p',
        text: 'Open the **Calls** tab to see incoming, outgoing and missed calls. Each entry shows the contact, direction, date and time. Tap any entry to call back instantly, and filter the list by All, Missed, Incoming or Outgoing.',
      },
      { type: 'h2', text: 'Notifications during calls' },
      {
        type: 'ul',
        items: [
          'New messages arrive silently so you are not interrupted.',
          'A second incoming call appears as a notification — end or decline the current call first.',
          'Missed calls remain visible in the Calls tab and the chat.',
        ],
      },
    ],
  },
  {
    slug: 'bro-privacy-security',
    title: 'Privacy & Security in Bro',
    summary:
      'How Bro handles encryption, metadata and permissions, why there is no algorithmic feed, and how opt-in connected AI will work.',
    productSlug: 'bro',
    categorySlug: 'privacy-security',
    readingTime: 8,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-13',
    order: 1,
    keywords: ['privacy', 'security', 'encryption', 'permissions', 'metadata', 'no algorithm', 'ai', 'byo agent', 'data'],
    body: [
      {
        type: 'p',
        text: 'Privacy is a product decision in Bro, not a setting buried in a menu. This guide explains what is encrypted, what data is still processed, and the permissions Bro requests.',
      },
      { type: 'h2', text: 'Privacy by design' },
      {
        type: 'ul',
        items: [
          'No algorithmic feed and no “people you may know”.',
          'No data sold to advertisers or data brokers.',
          'No engagement-bait notifications.',
          'Conversations stay chronological — newest at the bottom.',
        ],
      },
      { type: 'h2', text: 'End-to-end encryption' },
      {
        type: 'p',
        text: 'Messages and calls are encrypted end to end by default. Only you and the recipient hold the keys; even Bro / OMIX Systems cannot read message content. Encryption covers text, voice notes, photos, videos, documents and group messages.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Metadata is not content',
        text: 'To route and deliver messages, Bro stores metadata such as who contacted whom, group membership and timestamps. Message content stored on the service may also have a different at-rest protection than the in-transit E2E guarantee. Review the GitHub security documentation for the exact architecture.',
      },
      { type: 'h2', text: 'No algorithmic feed' },
      {
        type: 'checklist',
        items: [
          'All chats are ordered chronologically.',
          'No suggested contacts or hidden ranking.',
          'Read receipts are optional rather than forced.',
          'Typing indicators are off by default.',
          'Your history lives on your devices and Bro’s servers according to the retention model.',
        ],
      },
      { type: 'h2', text: 'Permissions Bro asks for' },
      {
        type: 'table',
        head: ['Permission', 'Why it is needed'],
        rows: [
          ['Camera', 'Take photos and video for messages and calls.'],
          ['Microphone', 'Record voice notes and transmit voice in calls.'],
          ['Storage (Android)', 'Save received photos, videos and files to the device.'],
          ['Contacts', 'Help you find people you know who also use Bro.'],
          ['Notifications', 'Alert you to new messages and incoming calls.'],
        ],
      },
      {
        type: 'p',
        text: 'Every permission can be revoked at any time from your device settings; Bro continues to work for features that do not require the revoked permission.',
      },
      { type: 'h2', text: 'Connected AI (coming soon)' },
      {
        type: 'p',
        text: 'Bro is exploring optional AI features such as summaries and smart replies. The principles are fixed:',
      },
      {
        type: 'ul',
        items: [
          '**Opt-in** — AI is never enabled by default.',
          '**User-controlled** — you decide what an agent can access.',
          '**Privacy-first** — features work inside Bro’s architecture rather than shipping data to unrelated services.',
          '**Bring your own agent** — you choose the agent or model, not Bro.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Questions about a specific build?',
        text: 'The Android and web apps share a codebase. For the most accurate security and infrastructure details (including TURN, signaling and storage), use the README in the linked GitHub repository.',
      },
    ],
  },
  {
    slug: 'bro-discover',
    title: 'Discover Music & Content in Bro',
    summary:
      'Connect SoundCloud, Audius and Bandcamp, browse curated and community music, and share tracks as rich cards in any chat.',
    productSlug: 'bro',
    categorySlug: 'discover',
    readingTime: 6,
    publishedAt: '2026-11-10',
    updatedAt: '2026-12-12',
    order: 1,
    keywords: ['discover', 'music', 'soundcloud', 'audius', 'bandcamp', 'playlists', 'share music', 'local files'],
    body: [
      {
        type: 'p',
        text: 'The Discover tab brings music and curated content into Bro without an infinite feed. Browse connected platforms, play inline, and send tracks into the conversation.',
      },
      { type: 'h2', text: 'Supported sources' },
      {
        type: 'table',
        head: ['Platform', 'Status', 'What you can do'],
        rows: [
          ['SoundCloud', 'Connected', 'Browse tracks, playlists and trending audio.'],
          ['Audius', 'Connected', 'Stream independent music and artist exclusives.'],
          ['Bandcamp', 'Connected', 'Explore albums, singles and community picks.'],
          ['Local files', 'Connected', 'Play music stored on your device.'],
        ],
      },
      { type: 'h2', text: 'Connect your accounts' },
      {
        type: 'steps',
        items: [
          { title: 'Open settings', body: 'Go to **Settings → Discover → Connected Accounts**.' },
          { title: 'Choose a platform', body: 'Tap SoundCloud, Audius or Bandcamp.' },
          { title: 'Sign in', body: 'Authorise Bro with your existing account.' },
          { title: 'Sync', body: 'Followed artists, liked tracks and playlists appear in Discover.' },
        ],
      },
      {
        type: 'p',
        text: 'You can disconnect a platform at any time from the same screen.',
      },
      { type: 'h2', text: 'Browse Discover' },
      {
        type: 'ul',
        items: [
          'Scroll a curated, community-driven feed updated by the Bro team.',
          'Play any track inline without leaving the app.',
          'Filter by genre, mood or recently added.',
          'Save tracks to a personal **Liked** collection.',
        ],
      },
      { type: 'h2', text: 'Share music into chat' },
      {
        type: 'ol',
        items: [
          'Find a track you love in Discover.',
          'Tap the share icon on the track.',
          'Choose a contact or group.',
          'The track arrives as a rich card — anyone can press play in the chat.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Listen together',
        text: 'When you share a track into a group, everyone can preview it from the card. It is an easy way to give a conversation a soundtrack without swapping apps.',
      },
    ],
  },
];

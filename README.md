# Moment App - Card Diary

A React Native diary app built with Expo and Zustand. Capture daily moments, organize memories, and relive past experiences through a beautifully designed timeline interface.

## Core Features

- **Home Screen**: Display today's cards, same-day cards from previous years, activity streak, and card count
- **Inline Editing**: Create and edit cards directly on the home screen without navigation
- **Rich Text Editor**: Bold, italic, underline, undo/redo, image insertion, and hashtag support
- **Timeline View**: Chronologically sorted cards with date search and navigation
- **Relations Page**: Tag-based and map-based card organization with segmented control
- **Swipe-to-Delete**: Intuitive card deletion with confirmation dialog
- **Persistent State**: Automatic data persistence using Zustand + AsyncStorage

## Technology Stack

### Core Framework

- **React Native** (v0.81.5): Cross-platform mobile app framework
- **Expo** (v54.0): Simplified React Native development and deployment
- **Expo Router** (v6.0): File-based routing with native navigation
- **React** (v19.1.0): UI component library

### State Management & Data

- **Zustand** (v5.0.8): Lightweight global state management
- **AsyncStorage** (v2.1.0): Persistent local data storage
- **React Native Render HTML** (v6.3.4): HTML content rendering

### UI & Interactions

- **React Native Reanimated** (v4.1.0): Smooth animations and transitions
- **React Native Gesture Handler** (v2.28.0): Gesture recognition for swipe-to-delete
- **Expo Vector Icons** (v15.0.3): Material Community Icons
- **React Native Pell Rich Editor** (v1.10.0): Rich text editing capabilities
- **Expo Image Picker** (v17.0.10): Image selection and management
- **React Native Screens & Safe Area**: Native navigation optimization and notch support

### Design

- **Material Design 3**: Custom implementation with rounded corners, elevated cards, FAB, and tonal buttons (no external UI library dependency)

## Getting Started

### Prerequisites

- Node.js 16+ installed
- pnpm installed (`npm install -g pnpm`)
- Expo Go app on your mobile device (optional, for testing)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd moment-app

# Install dependencies
pnpm install

# Start the development server
pnpm start
```

### Running on Different Platforms

```bash
# iOS
pnpm ios

# Android
pnpm android

# Web
pnpm web

# Lint
pnpm lint
```

## Project Structure

```
moment-app/
├── app/
│   ├── _layout.jsx          # Root navigation setup
│   ├── index.jsx            # App entry point (redirects to home)
│   └── (tabs)/
│       ├── _layout.jsx      # Bottom tab navigation layout
│       ├── home.jsx         # Home screen with daily & anniversary cards
│       ├── timeline.jsx     # Timeline view with date grouping
│       └── relation.jsx     # Tags and relations view
├── components/              # Reusable UI components
│   ├── AnimatedChip.jsx     # Interactive tag chip with animations
│   ├── AppHeader.jsx        # Header with streak and stats
│   ├── CardEditOverlay.jsx  # Card editing overlay
│   ├── CardItem.jsx         # Individual card component
│   ├── RichCardEditor.jsx   # Rich text editor interface
│   ├── SwipeDeleteRow.jsx   # Swipe gesture handler for deletion
│   ├── TagSelector.jsx      # Tag selection modal
│   ├── TimelineCard.jsx     # Timeline card wrapper
│   ├── Toast.jsx            # Notification component
│   └── ...
├── store/
│   └── useAppStore.js       # Zustand store with card & UI state
├── utils/
│   ├── dates.js             # Date utilities & grouping logic
│   ├── colors.js            # Color scheme constants
│   └── seed.js              # Sample data for development
├── package.json             # Project dependencies
└── README.md                # This file
```

## Key Features Explained

### Home Screen

Displays two sections:

1. **Today's Cards**: All cards created today, sorted by creation time
2. **Anniversary Cards**: Cards from the same day in previous years, helping you revisit past experiences

### Timeline View

Groups all cards by creation date in a vertical timeline format with date headers and visual connectors.

### State Management

Uses Zustand for simple yet powerful state management:

- Card CRUD operations
- UI state (editing, expanded, modals)
- Automatic persistence to AsyncStorage
- Selective persistence (only cards array to minimize storage)

### Animations

Built with React Native Reanimated for smooth, native-level animations:

- Spring animations for interactive elements
- Timing animations for transitions
- Scale transforms on user interactions

## Development Notes

- **No external UI library**: The design follows Material Design 3 principles but is implemented from scratch for flexibility and minimal dependencies
- **Responsive design**: Adapts to different screen sizes using `useWindowDimensions`
- **Gesture handling**: Swipe-to-delete implemented with React Native Gesture Handler for smooth, native-like interactions
- **Rich text editing**: Powered by Pell Rich Editor with custom toolbar and image support

## Future Enhancements

Potential features to expand functionality:

- Card detail page with full history
- Actual map integration for location-based cards
- Full-text search across all cards
- Cloud sync and multi-device support
- Export/backup functionality
- Dark mode support

## Architecture Decisions

The project is structured around these core concepts:

- **Inline editing**: Cards are edited directly on the home screen, reducing navigation friction
- **Chronological organization**: Timeline provides natural card ordering
- **Tag-based relations**: Flexible card association without rigid categories
- **Persistent state**: All data survives app restarts automatically
- **Performance optimization**: Memoization and selective re-renders prevent unnecessary updates

## License

Private project for educational purposes.

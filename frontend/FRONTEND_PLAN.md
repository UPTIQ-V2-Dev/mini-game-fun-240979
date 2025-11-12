# Small Game Application - Frontend Implementation Plan

## Tech Stack
- React 19 with TypeScript
- Vite build tool
- Shadcn UI components
- Tailwind v4
- React Router for navigation
- Zustand for game state management
- React Query for API calls

## Game Concept: Memory Card Game
A classic memory card matching game with user profiles, leaderboards, and different difficulty levels.

## Page-by-Page Implementation Plan

### 1. Home/Landing Page (`/`)
**Components:**
- `HomePage` - Main landing component
- `GameModeSelector` - Choose difficulty (Easy/Medium/Hard)
- `QuickPlayButton` - Start game without login
- `AuthPrompt` - Login/Register buttons

**Utils & Services:**
- No specific APIs needed
- Uses existing auth utilities

**Features:**
- Game mode selection
- Quick play option
- Authentication prompts

---

### 2. Authentication Pages (`/login`, `/register`)
**Components:**
- `LoginForm` - Email/password login
- `RegisterForm` - User registration
- `AuthLayout` - Shared auth page layout

**Utils & Services:**
- Uses existing `auth.ts` service
- Form validation with `react-hook-form` + `zod`

**APIs:**
- `POST /auth/login`
- `POST /auth/register`

---

### 3. Game Page (`/game`)
**Components:**
- `GameBoard` - Main game grid
- `GameCard` - Individual memory cards
- `GameHeader` - Timer, score, moves counter
- `GameControls` - Pause, restart buttons
- `WinModal` - Victory celebration
- `PauseModal` - Pause screen

**Utils & Services:**
- `gameUtils.ts` - Card shuffling, win detection
- `gameState.ts` - Zustand store for game state
- `gameTimer.ts` - Timer management hook

**Types:**
- `GameState`, `Card`, `GameMode`, `GameStats`

**APIs:**
- `POST /games` - Save game result
- `GET /games/user/:id` - User game history

**Features:**
- Card flipping animations
- Timer and move counter
- Pause/resume functionality
- Win detection and celebration

---

### 4. Profile Page (`/profile`)
**Components:**
- `ProfileHeader` - User info and avatar
- `GameStats` - Personal statistics
- `GameHistory` - Recent games list
- `AchievementBadges` - Unlocked achievements
- `SettingsPanel` - Game preferences

**Utils & Services:**
- `profileUtils.ts` - Statistics calculations
- `achievementSystem.ts` - Badge logic

**APIs:**
- `GET /users/profile`
- `GET /games/stats/:userId`
- `PUT /users/preferences`

---

### 5. Leaderboard Page (`/leaderboard`)
**Components:**
- `LeaderboardTable` - Top players ranking
- `FilterTabs` - By difficulty/time period
- `PlayerRank` - Individual player row
- `LeaderboardCard` - Compact leaderboard view

**Utils & Services:**
- `leaderboardUtils.ts` - Ranking calculations

**APIs:**
- `GET /leaderboard?difficulty={easy|medium|hard}&period={week|month|all}`

---

### 6. Game History Page (`/history`)
**Components:**
- `HistoryList` - Game sessions list
- `HistoryItem` - Individual game result
- `HistoryFilters` - Date/difficulty filters
- `StatsSummary` - Overall performance

**APIs:**
- `GET /games/history/:userId?page={n}&limit={n}`

---

## Common Components & Layout

### Layout Components
- `AppLayout` - Main app wrapper with sidebar
- `GameLayout` - Layout for game-specific pages
- `Sidebar` - Navigation menu
- `Header` - Top navigation with user menu
- `Footer` - App footer

### Shared Components
- `LoadingSpinner` - Loading states
- `ErrorBoundary` - Error handling
- `ConfirmDialog` - Confirmation modals
- `ScoreDisplay` - Formatted score component

### Common Utils
- `constants.ts` - Game constants (difficulty settings, scoring)
- `localStorage.ts` - Local storage helpers for game preferences
- `animations.ts` - Card flip and win animations
- `soundUtils.ts` - Sound effects (optional)

### Types
- `game.ts` - Game-related types
- `leaderboard.ts` - Leaderboard types
- `achievements.ts` - Achievement system types

### State Management
- `gameStore.ts` - Zustand store for game state
- `userStore.ts` - User preferences and settings

### API Endpoints Summary
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /games` - Save completed game
- `GET /games/user/:id` - User's game history
- `GET /games/stats/:userId` - User statistics
- `GET /leaderboard` - Global rankings
- `GET /users/profile` - User profile data
- `PUT /users/preferences` - Update user settings

## Implementation Order
1. Setup routing and basic layout
2. Implement authentication pages
3. Create game logic and components
4. Add profile and statistics
5. Implement leaderboard system
6. Add game history and achievements
7. Polish animations and UX

## Key Features
- Responsive design for mobile/desktop
- Offline game mode (local storage)
- Real-time leaderboard updates
- Achievement system
- Sound effects toggle
- Theme customization
- Progressive difficulty
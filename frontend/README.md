# SonicInsight AI - Audio Emotion & Sound Detection

An intelligent web application for analyzing emotions and sounds from audio using advanced AI models.

## Features

- 🎵 **Emotion Detection** - Detect emotions (Happy, Sad, Angry, Neutral, Fearful, Surprised, Disgusted) from audio
- 🔊 **Sound Classification** - Identify speech, music, environmental sounds, noise, and silence
- 🎙️ **Live Microphone Analysis** - Real-time emotion detection from your microphone
- 📊 **Audio Analytics** - Visualize waveforms, spectrograms, and audio features
- 📈 **Dashboard** - View analysis history and trends
- 📄 **PDF Reports** - Generate and download analysis reports

## Getting Started

### Prerequisites
- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd SonicInsight/frontend

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── services/        # API services
├── utils/           # Utility functions
└── lib/             # Common utilities
```

## Technologies Used

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Framework**: shadcn/ui + Tailwind CSS
- **State Management**: TanStack React Query
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **Audio Visualization**: wavesurfer.js
- **Charts**: Chart.js
- **Routing**: React Router v6
- **Notifications**: Sonner
- **HTTP Client**: Axios

## Architecture

- **Pages**: Landing, Login, Signup, Dashboard, Analyzer, Live Detection, History, Settings
- **Authentication**: Context-based with localStorage persistence
- **Protected Routes**: Route guards for authenticated-only pages
- **Mock Data**: Works without backend during development

## Deployment

Follow your preferred deployment platform's documentation:
- Vercel
- Netlify
- GitHub Pages
- Traditional hosting (build and serve dist/)

## License

This project is private and all rights are reserved.

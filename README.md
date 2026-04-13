# StreamTV - Pakistani TV Streaming App

A beautiful, modern TV streaming application featuring Pakistani channels like Tamasha, ARY, Geo, Hum TV, and more. Built with React, Three.js, and Framer Motion for stunning 3D animations and Apple-style design.

## Features

- 🎬 **Multiple TV Channels**: Watch Tamasha, ARY Digital, Geo TV, Hum TV, Dawn News, PTV Home, Express News, and Bol News
- 🎨 **Apple-Style Design**: Beautiful glassmorphism effects and smooth animations
- 🔮 **3D Animated Background**: Interactive 3D sphere using Three.js and React Three Fiber
- 📱 **Responsive Design**: Works perfectly on all devices
- 🔍 **Search & Filter**: Find your favorite channels easily
- 🔴 **Live Indicators**: Real-time live status badges
- 👁️ **Viewer Counts**: See how many people are watching each channel

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Framer Motion** - Animation library
- **Three.js + React Three Fiber** - 3D graphics
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **CORS** - Cross-origin resource sharing

## Project Structure

```
/workspace
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Background3D.jsx    # 3D animated background
│   │   │   ├── Navbar.jsx          # Navigation bar
│   │   │   ├── ChannelCard.jsx     # Channel card component
│   │   │   └── ChannelModal.jsx    # Channel detail modal
│   │   ├── pages/
│   │   │   └── Home.jsx            # Main page
│   │   ├── styles/
│   │   │   └── global.css          # Global styles
│   │   ├── utils/
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── public/
│   │   └── tv-icon.svg             # App icon
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd /workspace/backend
npm install
npm run dev
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd /workspace/frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## API Endpoints

- `GET /api/channels` - Get all channels
- `GET /api/channels/:id` - Get single channel by ID
- `GET /api/channels/live` - Get all live channels
- `GET /api/categories` - Get all categories
- `GET /api/health` - Health check endpoint

### Query Parameters for /api/channels
- `category` - Filter by category (e.g., Entertainment, News)
- `search` - Search channels by name

## Design Highlights

### 3D Animated Background
- Uses React Three Fiber for WebGL rendering
- Animated sphere with distortion effect
- Auto-rotating with mouse interaction disabled for performance

### Glassmorphism Effects
- Frosted glass appearance on cards and navigation
- Backdrop blur filters
- Subtle borders and shadows

### Animations
- Smooth page transitions with Framer Motion
- Hover effects on cards with 3D transforms
- Staggered animations for grid items
- Pulsing live badges

### Color Scheme
- Dark theme with purple/blue gradients
- High contrast for readability
- Accent colors for live indicators

## Customization

### Adding New Channels
Edit the `channels` array in `/workspace/backend/server.js`:

```javascript
{
  id: 9,
  name: 'Your Channel',
  category: 'Entertainment',
  logo: 'https://example.com/logo.png',
  streamUrl: 'https://example.com/stream',
  description: 'Channel description',
  isLive: true,
  viewers: 10000
}
```

### Changing Colors
Modify CSS variables in `/workspace/frontend/src/styles/global.css`:

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --dark-bg: #0a0a0f;
  /* ... other variables */
}
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Requires WebGL support for 3D background.

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Credits

Created with ❤️ for Pakistani TV enthusiasts

---

**Note**: This is a demo application. For production use, you would need to integrate actual streaming URLs and implement proper authentication, DRM, and content licensing.

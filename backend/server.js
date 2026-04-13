import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample TV Channels Data (Pakistani channels)
const channels = [
  {
    id: 1,
    name: 'Tamasha',
    category: 'Entertainment',
    logo: 'https://via.placeholder.com/100x100/FF6B6B/ffffff?text=Tamasha',
    streamUrl: 'https://example.com/tamasha-stream',
    description: 'Premium entertainment channel with dramas and shows',
    isLive: true,
    viewers: 15420
  },
  {
    id: 2,
    name: 'ARY Digital',
    category: 'Entertainment',
    logo: 'https://via.placeholder.com/100x100/4ECDC4/ffffff?text=ARY',
    streamUrl: 'https://example.com/ary-stream',
    description: 'Leading entertainment channel with popular dramas',
    isLive: true,
    viewers: 23150
  },
  {
    id: 3,
    name: 'Geo TV',
    category: 'News & Entertainment',
    logo: 'https://via.placeholder.com/100x100/45B7D1/ffffff?text=GEO',
    streamUrl: 'https://example.com/geo-stream',
    description: 'Pakistan\'s leading news and entertainment channel',
    isLive: true,
    viewers: 31200
  },
  {
    id: 4,
    name: 'Hum TV',
    category: 'Entertainment',
    logo: 'https://via.placeholder.com/100x100/96CEB4/ffffff?text=HUM',
    streamUrl: 'https://example.com/hum-stream',
    description: 'Quality dramas and entertainment programs',
    isLive: true,
    viewers: 18900
  },
  {
    id: 5,
    name: 'Dawn News',
    category: 'News',
    logo: 'https://via.placeholder.com/100x100/FFEAA7/333333?text=Dawn',
    streamUrl: 'https://example.com/dawn-stream',
    description: '24/7 English news channel',
    isLive: true,
    viewers: 8500
  },
  {
    id: 6,
    name: 'PTV Home',
    category: 'Entertainment',
    logo: 'https://via.placeholder.com/100x100/74B9FF/ffffff?text=PTV',
    streamUrl: 'https://example.com/ptv-stream',
    description: 'National broadcaster with diverse content',
    isLive: true,
    viewers: 12300
  },
  {
    id: 7,
    name: 'Express News',
    category: 'News',
    logo: 'https://via.placeholder.com/100x100/FD79A8/ffffff?text=Express',
    streamUrl: 'https://example.com/express-stream',
    description: 'Breaking news and current affairs',
    isLive: true,
    viewers: 14200
  },
  {
    id: 8,
    name: 'Bol News',
    category: 'News',
    logo: 'https://via.placeholder.com/100x100/A29BFE/ffffff?text=Bol',
    streamUrl: 'https://example.com/bol-stream',
    description: 'Urdu news and talk shows',
    isLive: false,
    viewers: 0
  }
];

const categories = [...new Set(channels.map(ch => ch.category))];

// Routes

// Get all channels
app.get('/api/channels', (req, res) => {
  const { category, search } = req.query;
  
  let filteredChannels = channels;
  
  if (category) {
    filteredChannels = filteredChannels.filter(ch => ch.category === category);
  }
  
  if (search) {
    filteredChannels = filteredChannels.filter(ch => 
      ch.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    count: filteredChannels.length,
    data: filteredChannels
  });
});

// Get single channel
app.get('/api/channels/:id', (req, res) => {
  const channel = channels.find(ch => ch.id === parseInt(req.params.id));
  
  if (!channel) {
    return res.status(404).json({
      success: false,
      message: 'Channel not found'
    });
  }
  
  res.json({
    success: true,
    data: channel
  });
});

// Get all categories
app.get('/api/categories', (req, res) => {
  res.json({
    success: true,
    count: categories.length,
    data: categories
  });
});

// Get live channels
app.get('/api/channels/live', (req, res) => {
  const liveChannels = channels.filter(ch => ch.isLive);
  
  res.json({
    success: true,
    count: liveChannels.length,
    data: liveChannels
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'TV Streaming API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎬 TV Streaming Backend running on port ${PORT}`);
  console.log(`📺 Available endpoints:`);
  console.log(`   - GET /api/channels`);
  console.log(`   - GET /api/channels/:id`);
  console.log(`   - GET /api/categories`);
  console.log(`   - GET /api/channels/live`);
  console.log(`   - GET /api/health`);
});

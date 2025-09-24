# Word Game 🎮

A modern, interactive word-guessing game built with Next.js and React. Players must find letters in a grid to spell out words within a time limit, with scoring based on speed and accuracy.

## 🎯 Game Features

### Core Gameplay
- **Word Spelling**: Find and click letters in the correct order to spell target words
- **Letter Grid**: Dynamic 20-letter grid containing all letters needed for the current word plus random letters
- **Sequential Input**: Letters must be clicked in the exact order they appear in the target word
- **Real-time Feedback**: Immediate visual and audio feedback for correct/incorrect selections

### Scoring System
- **Base Points**: 5 points per correct letter
- **Time Bonus**: 10 points × remaining seconds when word is completed
- **Performance Ratings**:
  - 🏆 Excellent: 600+ points
  - ⭐ Great job: 400-599 points
  - 👍 Good work: 200-399 points
  - 💪 Keep practicing: <200 points

### Difficulty Levels
- **Easy**: 40 seconds per round, enhanced visual feedback
- **Medium**: 30 seconds per round (default)
- **Hard**: 20 seconds per round, reduced visual hints
- **Expert**: 15 seconds per round, minimal visual assistance

### Game Modes
- **Single Player**: Play through 3 randomly selected words
- **Shared Challenges**: Challenge friends via shareable URLs
- **Custom Word Sets**: Support for custom word lists via URL parameters

## 🎨 Visual Features

### Modern UI Design
- **Glass Morphism**: Translucent components with backdrop blur effects
- **Gradient Backgrounds**: Dynamic color gradients throughout the interface
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Theme**: Modern dark color scheme with colorful accents

### Animations & Effects
- **Framer Motion Integration**: Smooth animations and transitions
- **Difficulty-Based Styling**: Visual elements adapt to selected difficulty
- **Interactive Feedback**: Hover effects, scaling, and rotation animations
- **Performance Settings**: Option to disable animations for better performance

### Visual Indicators
- **Timer Display**: Countdown with color-coded urgency (green → red)
- **Progress Tracking**: Round counter and completion status
- **Letter States**: Visual distinction between available, used, and required letters
- **Word Completion**: Celebration animations when words are completed

## 🔊 Audio System

### Sound Effects
- **Click Sounds**: Feedback for correct letter selections
- **Error Sounds**: Audio cues for incorrect attempts
- **Success Sounds**: Celebration audio when words are completed
- **Background Music**: Optional ambient music during gameplay

### Audio Controls
- **Master Volume**: Global volume control (0-100%)
- **Individual Sound Types**: Toggle specific sound categories
- **Browser Support**: Fallback handling for unsupported audio formats

## ⚙️ Settings & Customization

### Game Settings
- **Difficulty Selection**: Four difficulty levels with different time limits
- **Animation Controls**: Enable/disable animations for performance
- **Audio Preferences**: Individual control over sound effects and music
- **Vibration Support**: Haptic feedback on supported devices

### Persistent Storage
- **Local Storage**: Settings automatically saved across sessions
- **Cross-Session Continuity**: Preferences maintained between game sessions
- **Error Handling**: Graceful fallback for corrupted or missing data

## 🌐 Social Features

### Score Sharing
- **Shareable URLs**: Generate links containing player name, score, and word list
- **Challenge Mode**: Friends can play the same word set
- **Performance Comparison**: Compare scores on shared challenges
- **Custom Difficulty**: Shared games maintain original difficulty settings

### URL Parameters
```
?name=PlayerName&score=450&words=APPLE,BANANA,ORANGE&difficulty=HARD
```

## 🎲 Word Pool

### Available Words (100+ words across categories)
- **Fruits**: Apple, Banana, Orange, Grape, Lemon, Peach, Berry, Melon
- **Objects**: Chair, Table, Couch, Desk, Shelf, Lamp, Mirror, Window
- **Places**: House, School, Store, Park, Beach, Mountain, River, Forest
- **Animals**: Dog, Cat, Bird, Fish, Horse, Rabbit, Tiger, Lion
- **Items**: Book, Pen, Paper, Phone, Watch, Key, Wallet, Bag
- **Transport**: Car, Bike, Train, Plane, Boat, Bus, Truck, Metro
- **Food**: Pizza, Bread, Cheese, Milk, Water, Juice, Coffee, Tea
- **Clothing**: Shirt, Pants, Dress, Shoes, Hat, Coat, Belt, Ring
- **Colors**: Red, Blue, Green, Yellow, Black, White, Pink, Purple
- **Actions**: Happy, Smile, Laugh, Dance, Sing, Play, Jump, Run
- **Weather**: Cloud, Rain, Snow, Wind, Storm, Thunder, Shine, Bright
- **Activities**: Game, Sport, Music, Art, Draw, Paint, Write, Read
- **Emotions**: Friend, Family, Love, Heart, Dream, Hope, Wish, Magic

## 🏗️ Technical Architecture

### Frontend Stack
- **Next.js 15.5.3**: React framework with App Router
- **React 19.1.0**: Latest React with concurrent features
- **Framer Motion 12.23.19**: Animation library
- **Tailwind CSS 4**: Utility-first CSS framework
- **React Icons 5.3.0**: Icon component library

### Custom Hooks
- **useGameSettings**: Manages game configuration and audio
- **useGameTimer**: Handles countdown timers and round progression
- **useLetterGrid**: Generates randomized letter grids
- **useWordSelection**: Manages word pools and selection logic

### Component Architecture
```
WordGame (Main Container)
├── SharedScoreDisplay (Challenge Mode UI)
├── WordDisplay (Current Word & Timer)
├── LetterGrid (Interactive Letter Grid)
├── GameHints (Helper Information)
├── ScoreModal (Game Over Screen)
└── SettingsModal (Configuration Panel)
```

### State Management
- **React Hooks**: useState, useEffect, useCallback, useMemo
- **Local Storage**: Persistent settings storage
- **URL Parameters**: Share and challenge functionality
- **Client-Side Hydration**: SSR/CSR compatibility

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation Steps
```bash
# Clone the repository
git clone <repository-url>
cd word-game

# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# or
yarn dev

# Build for production
npm run build
npm start
```

### Audio Setup
Place these audio files in `/public/sounds/`:
- `click.mp3` - Button click sound effect
- `success.mp3` - Word completion sound effect
- `error.mp3` - Incorrect letter sound effect
- `background.mp3` - Background music loop (optional)

**Audio Guidelines:**
- Keep sound effects under 100KB
- Use 0.5-2 second clips for effects
- MP3 format recommended for browser compatibility
- Normalize audio levels for consistent volume

## 🎮 How to Play

1. **Start Game**: Click letters in the grid to spell the target word
2. **Letter Order**: Must click letters in the exact sequence shown
3. **Time Pressure**: Complete each word before the timer runs out
4. **Score Points**: Earn points for correct letters and time bonuses
5. **Multiple Rounds**: Progress through 3 different words
6. **Share Results**: Challenge friends with your score and word set

### Tips for High Scores
- **Speed Matters**: Faster completion = higher time bonus
- **Plan Ahead**: Scan the grid before starting each word
- **Difficulty Strategy**: Higher difficulty = more challenging but same scoring
- **Visual Cues**: Use letter highlighting to track progress

## 🔧 Configuration

### Environment Variables
No environment variables required for basic functionality.

### Build Configuration
- **next.config.mjs**: Next.js configuration
- **tailwind.config.js**: Tailwind CSS settings
- **eslint.config.mjs**: Code linting rules

## 🐛 Troubleshooting

### Common Issues
- **Audio Not Playing**: Check browser autoplay policies
- **Animations Lagging**: Disable animations in settings
- **Hydration Errors**: Client-side only features are properly guarded
- **Mobile Performance**: Optimized for touch interactions

### Browser Support
- **Modern Browsers**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 88+
- **Audio Support**: MP3, WAV, OGG formats
- **LocalStorage**: Required for settings persistence

## 📱 Mobile Optimization

- **Touch Interface**: Optimized for finger/thumb interaction
- **Responsive Grid**: Adapts to different screen sizes
- **Haptic Feedback**: Vibration support on compatible devices
- **Performance Mode**: Reduced animations for smoother gameplay

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source. See LICENSE file for details.

## 🆕 Version History

### Current Version: 0.1.0
- Initial release with full gameplay features
- Modern UI with animations and sound
- Difficulty levels and customization options
- Score sharing and challenge system
- Mobile optimization and responsive design

---

**Enjoy playing the Word Game! 🎉**

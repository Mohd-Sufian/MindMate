# MindMate - Your Mental Health Companion

A modern, responsive web application designed to support users in managing their mental well-being through intelligent mood tracking, personalized wellness routines, and easy access to mental health resources.

## 🌟 Features

### Core Features
- **Mood Tracking**: Emoji-based mood input with context and tags
- **AI Companion**: Empathetic chatbot for mental health support
- **Wellness Activities**: Guided meditation, breathing exercises, and mindfulness practices
- **Journaling**: Free-form and prompted journaling with mood linking
- **Dashboard**: Personalized insights and mood trends
- **Resources**: Mental health articles and crisis support

### Key Highlights
- 📱 **Mobile-First Design**: Responsive interface optimized for all devices
- 🎨 **Modern UI**: Beautiful, calming design with smooth animations
- 🔒 **Privacy-Focused**: Local data storage with optional cloud sync
- 🧠 **AI-Powered**: Intelligent mood analysis and personalized recommendations
- 🚨 **Crisis Support**: Quick access to emergency resources and helplines

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MindMate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 📱 App Structure

### Pages
- **Onboarding**: Welcome flow and user setup
- **Dashboard**: Overview with mood summary and AI recommendations
- **Mood Tracker**: Daily mood logging with context
- **Journal**: Writing prompts and reflection tools
- **Wellness**: Meditation and breathing exercises
- **AI Companion**: Chatbot for mental health support
- **Resources**: Articles and crisis support
- **Profile**: Settings and account management

### Components
- **Layout**: Navigation and app structure
- **Mood Components**: Mood selection and history
- **Wellness Components**: Activity timers and instructions
- **Chat Components**: AI conversation interface

### State Management
- **Auth Store**: User authentication and profile data
- **Mood Store**: Mood entries and analytics
- **Local Storage**: Persistent data across sessions

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern React with hooks
- **Material-UI**: Component library for consistent design
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing
- **Zustand**: Lightweight state management
- **React Hook Form**: Form handling and validation

### Styling
- **Emotion**: CSS-in-JS styling
- **Material-UI Theme**: Custom theme with mental health colors
- **Responsive Design**: Mobile-first approach

### Development Tools
- **Create React App**: Development environment
- **ESLint**: Code linting
- **Prettier**: Code formatting

## 🎨 Design System

### Colors
- **Primary**: `#6366f1` (Indigo) - Main brand color
- **Secondary**: `#f59e0b` (Amber) - Accent color
- **Success**: `#10b981` (Emerald) - Positive actions
- **Warning**: `#f59e0b` (Amber) - Caution states
- **Error**: `#ef4444` (Red) - Error states

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales appropriately across devices

### Components
- **Cards**: Elevated surfaces with rounded corners
- **Buttons**: Gradient backgrounds with hover effects
- **Icons**: Material Design icons with custom styling
- **Animations**: Smooth transitions and micro-interactions

## 📊 Features in Detail

### Mood Tracking
- 5-point emoji scale (😢 to 😊)
- Context input for mood details
- Tag system for categorization
- Historical mood visualization
- Streak tracking and achievements

### AI Companion
- Empathetic conversation responses
- Keyword-based mood analysis
- Wellness activity suggestions
- Crisis detection and support
- Quick reply buttons

### Wellness Activities
- Guided meditation sessions
- Breathing exercises with timers
- Progressive muscle relaxation
- Gratitude practices
- Mindful walking instructions

### Journaling
- Writing prompts by category
- Free-form journal entries
- Mood-linked journaling
- Voice input support (planned)
- Entry history and search

### Dashboard
- Daily mood summary
- AI-powered recommendations
- Weekly mood trends
- Wellness score calculation
- Quick action buttons

### Resources
- Mental health articles
- Crisis support contacts
- Self-help tools
- Professional resource links
- Emergency helpline access

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=your_api_url
REACT_APP_AI_API_KEY=your_ai_api_key
```

### Customization
- **Theme**: Modify colors in `src/App.js`
- **Content**: Update wellness activities in respective components
- **AI Responses**: Customize responses in `AICompanion.js`

## 📱 Mobile Optimization

### Responsive Features
- **Bottom Navigation**: Mobile-first navigation
- **Touch Targets**: 44px minimum touch areas
- **Gesture Support**: Swipe gestures for navigation
- **Offline Support**: Local storage for core features
- **PWA Ready**: Progressive web app capabilities

### Performance
- **Lazy Loading**: Component-based code splitting
- **Optimized Images**: WebP format with fallbacks
- **Minimal Bundle**: Tree-shaking and optimization
- **Fast Loading**: Optimized for slow connections

## 🚨 Crisis Support

### Emergency Features
- **Crisis Button**: Quick access to emergency resources
- **Helpline Integration**: Direct phone number access
- **Safety Planning**: Crisis intervention tools
- **Professional Resources**: Therapist finder and support groups

### Safety Measures
- **Crisis Detection**: AI monitoring for crisis language
- **Emergency Contacts**: Quick access to saved contacts
- **Safety Information**: Educational content about mental health
- **Professional Disclaimer**: Clear boundaries about AI limitations

## 🔮 Future Enhancements

### Planned Features
- **Voice Recognition**: Speech-to-text for journaling
- **Wearable Integration**: Smartwatch mood tracking
- **Group Support**: Community features and support groups
- **Advanced Analytics**: Machine learning mood predictions
- **Therapist Integration**: Professional booking system

### Technical Improvements
- **Backend API**: Full backend implementation
- **Real-time Chat**: WebSocket-based AI conversations
- **Push Notifications**: Reminder system
- **Data Export**: User data portability
- **Offline Mode**: Enhanced offline capabilities

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style
- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Add comments for complex logic

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Getting Help
- **Documentation**: Check this README and code comments
- **Issues**: Report bugs via GitHub issues
- **Discussions**: Use GitHub discussions for questions

### Mental Health Resources
- **Crisis Text Line**: Text HOME to 741741
- **National Suicide Prevention Lifeline**: 988
- **Emergency Services**: 911 (for immediate emergencies)

## 🙏 Acknowledgments

- **Material-UI**: Component library and design system
- **Framer Motion**: Animation library
- **React Community**: Framework and ecosystem
- **Mental Health Professionals**: Content and safety guidance

---

**Note**: This application is designed to support mental wellness but is not a substitute for professional mental health care. Always seek professional help for serious mental health concerns. 
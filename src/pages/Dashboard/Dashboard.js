import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  Button,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  Psychology,
  Spa,
  Book,
  Chat,
  Info,
  EmojiEmotions,
  LocalFireDepartment,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { useMoodStore } from '../../store/moodStore';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useAuthStore();
  const { currentStreak, longestStreak, getMoodAnalytics, getMoodTrends } = useMoodStore();
  const analytics = getMoodAnalytics();
  const trends = getMoodTrends();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getMoodColor = (score) => {
    if (score >= 4) return '#10b981';
    if (score >= 3) return '#f59e0b';
    return '#ef4444';
  };

  const getMoodEmoji = (score) => {
    if (score >= 4) return '😊';
    if (score >= 3) return '🙂';
    return '😔';
  };

  const aiRecommendations = [
    {
      title: 'Take a 5-minute breathing break',
      description: 'Based on your recent stress levels',
      icon: '🧘',
      action: 'Start',
    },
    {
      title: 'Write in your journal',
      description: 'You haven\'t journaled in 2 days',
      icon: '📝',
      action: 'Journal',
    },
    {
      title: 'Try a quick meditation',
      description: 'Perfect for your current mood',
      icon: '🧘‍♀️',
      action: 'Meditate',
    },
  ];

  const quickActions = [
    { label: 'Track Mood', icon: <EmojiEmotions />, color: '#6366f1' },
    { label: 'Journal', icon: <Book />, color: '#f59e0b' },
    { label: 'Wellness', icon: <Spa />, color: '#10b981' },
    { label: 'AI Chat', icon: <Chat />, color: '#8b5cf6' },
  ];

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
            {getGreeting()}, {user?.name || 'there'}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {format(new Date(), 'EEEE, MMMM do')} • Let's check in on your mental wellness
          </Typography>
        </Box>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {quickActions.map((action, index) => (
            <Grid item xs={6} sm={3} key={action.label}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center', py: 3 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      background: `linear-gradient(135deg, ${action.color}20 0%, ${action.color}40 100%)`,
                      color: action.color,
                    }}
                  >
                    {action.icon}
                  </Box>
                  <Typography variant="body2" fontWeight={500}>
                    {action.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Mood Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  mr: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                <EmojiEmotions />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={600}>
                  Today's Mood Check-in
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {analytics.totalEntries > 0 
                    ? `Your average mood: ${analytics.averageMood.toFixed(1)}/5`
                    : 'Start tracking your mood to see insights'
                  }
                </Typography>
              </Box>
            </Box>

            {analytics.totalEntries > 0 && (
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Current streak
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {currentStreak} days
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(currentStreak / Math.max(longestStreak, 7)) * 100}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    },
                  }}
                />
              </Box>
            )}

            <Button
              variant="contained"
              fullWidth
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                },
              }}
            >
              Track Today's Mood
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Typography variant="h6" gutterBottom fontWeight={600} sx={{ mb: 2 }}>
          <Psychology sx={{ mr: 1, verticalAlign: 'middle' }} />
          AI Recommendations
        </Typography>
        
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {aiRecommendations.map((rec, index) => (
            <Grid item xs={12} key={index}>
              <Card
                sx={{
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="h4" sx={{ mr: 2 }}>
                        {rec.icon}
                      </Typography>
                      <Box>
                        <Typography variant="body1" fontWeight={500} gutterBottom>
                          {rec.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {rec.description}
                        </Typography>
                      </Box>
                    </Box>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
                        borderColor: '#6366f1',
                        color: '#6366f1',
                        '&:hover': {
                          borderColor: '#4f46e5',
                          backgroundColor: 'rgba(99, 102, 241, 0.05)',
                        },
                      }}
                    >
                      {rec.action}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Weekly Mood Chart */}
      {analytics.totalEntries > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                This Week's Mood
              </Typography>
              
              <Box sx={{ mt: 3 }}>
                {trends.map((day, index) => (
                  <Box key={day.date} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        {format(new Date(day.date), 'EEE')}
                      </Typography>
                      <Typography variant="body2" fontWeight={500}>
                        {day.averageMood ? `${day.averageMood.toFixed(1)}/5` : 'No entry'}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={day.averageMood ? (day.averageMood / 5) * 100 : 0}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'rgba(0,0,0,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: day.averageMood 
                            ? `linear-gradient(135deg, ${getMoodColor(day.averageMood)} 0%, ${getMoodColor(day.averageMood)}80 100%)`
                            : 'transparent',
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <LocalFireDepartment sx={{ fontSize: 40, color: '#f59e0b', mb: 1 }} />
                <Typography variant="h4" fontWeight={600} color="#f59e0b">
                  {currentStreak}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Day Streak
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <EmojiEmotions sx={{ fontSize: 40, color: '#6366f1', mb: 1 }} />
                <Typography variant="h4" fontWeight={600} color="#6366f1">
                  {analytics.totalEntries}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Mood Entries
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
};

export default Dashboard; 
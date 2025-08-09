import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Avatar,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  Spa,
  SelfImprovement,
  MusicNote,
  FitnessCenter,
  Bedtime,
  Psychology,
  Timer,
  PlayArrow,
  Pause,
  Stop,
  VolumeUp,
  VolumeOff,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Wellness = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(300); // 5 minutes
  const [isMuted, setIsMuted] = useState(false);
  const [showActivity, setShowActivity] = useState(false);

  const wellnessActivities = [
    {
      id: 1,
      title: 'Mindful Breathing',
      description: 'A simple 5-minute breathing exercise to calm your mind',
      duration: '5 min',
      category: 'breathing',
      icon: '🫁',
      color: '#10b981',
      instructions: [
        'Find a comfortable seated position',
        'Close your eyes and take a deep breath in',
        'Hold for 4 seconds',
        'Exhale slowly for 6 seconds',
        'Repeat this cycle for 5 minutes'
      ],
    },
    {
      id: 2,
      title: 'Body Scan Meditation',
      description: 'Progressive relaxation to release tension',
      duration: '10 min',
      category: 'meditation',
      icon: '🧘',
      color: '#6366f1',
      instructions: [
        'Lie down in a comfortable position',
        'Close your eyes and take a few deep breaths',
        'Focus your attention on your toes',
        'Slowly move your attention up your body',
        'Notice any tension and let it go'
      ],
    },
    {
      id: 3,
      title: 'Gratitude Practice',
      description: 'Reflect on things you\'re thankful for',
      duration: '3 min',
      category: 'mindfulness',
      icon: '🙏',
      color: '#f59e0b',
      instructions: [
        'Sit comfortably and close your eyes',
        'Think of three things you\'re grateful for today',
        'For each one, take a moment to really feel the gratitude',
        'Notice how this makes you feel',
        'Take a deep breath and open your eyes'
      ],
    },
    {
      id: 4,
      title: 'Progressive Muscle Relaxation',
      description: 'Systematically tense and relax muscle groups',
      duration: '8 min',
      category: 'relaxation',
      icon: '💪',
      color: '#8b5cf6',
      instructions: [
        'Start with your feet and work up to your head',
        'Tense each muscle group for 5 seconds',
        'Release and feel the relaxation',
        'Move to the next muscle group',
        'Take deep breaths throughout'
      ],
    },
    {
      id: 5,
      title: 'Loving-Kindness Meditation',
      description: 'Send positive thoughts to yourself and others',
      duration: '7 min',
      category: 'meditation',
      icon: '❤️',
      color: '#ef4444',
      instructions: [
        'Sit comfortably and close your eyes',
        'Start by sending love to yourself',
        'Then extend it to someone you care about',
        'Next, to someone neutral',
        'Finally, to someone you find challenging'
      ],
    },
    {
      id: 6,
      title: 'Mindful Walking',
      description: 'Turn your daily walk into a meditation',
      duration: '15 min',
      category: 'movement',
      icon: '🚶',
      color: '#06b6d4',
      instructions: [
        'Walk at a comfortable pace',
        'Focus on the sensation of your feet touching the ground',
        'Notice your breath as you walk',
        'Observe the sights, sounds, and smells around you',
        'If your mind wanders, gently return to your walking'
      ],
    },
  ];

  const categories = [
    { name: 'All', color: '#6366f1' },
    { name: 'Meditation', color: '#6366f1' },
    { name: 'Breathing', color: '#10b981' },
    { name: 'Mindfulness', color: '#f59e0b' },
    { name: 'Relaxation', color: '#8b5cf6' },
    { name: 'Movement', color: '#06b6d4' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredActivities = selectedCategory === 'All' 
    ? wellnessActivities 
    : wellnessActivities.filter(activity => activity.category === selectedCategory.toLowerCase());

  const handleActivitySelect = (activity) => {
    setSelectedActivity(activity);
    setShowActivity(true);
  };

  const handleStartActivity = () => {
    setIsPlaying(true);
    setCurrentTime(0);
    toast.success(`Starting ${selectedActivity.title}... 🧘`);
  };

  const handlePauseActivity = () => {
    setIsPlaying(false);
  };

  const handleStopActivity = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setShowActivity(false);
    setSelectedActivity(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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
            Wellness Activities
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Take time for yourself with guided practices
          </Typography>
        </Box>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Box sx={{ mb: 4, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {categories.map((category) => (
            <Chip
              key={category.name}
              label={category.name}
              onClick={() => setSelectedCategory(category.name)}
              variant={selectedCategory === category.name ? "filled" : "outlined"}
              sx={{
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                },
              }}
            />
          ))}
        </Box>
      </motion.div>

      {/* Activities Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Grid container spacing={3}>
          {filteredActivities.map((activity, index) => (
            <Grid item xs={12} sm={6} key={activity.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    },
                  }}
                  onClick={() => handleActivitySelect(activity)}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          mr: 2,
                          background: `linear-gradient(135deg, ${activity.color} 0%, ${activity.color}80 100%)`,
                          fontSize: '1.5rem',
                        }}
                      >
                        {activity.icon}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {activity.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activity.duration}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {activity.description}
                    </Typography>
                    <Chip
                      label={activity.category}
                      size="small"
                      sx={{
                        backgroundColor: `${activity.color}20`,
                        color: activity.color,
                        fontWeight: 500,
                      }}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Activity Dialog */}
      <Dialog
        open={showActivity}
        onClose={() => setShowActivity(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                background: `linear-gradient(135deg, ${selectedActivity?.color} 0%, ${selectedActivity?.color}80 100%)`,
                fontSize: '1.5rem',
              }}
            >
              {selectedActivity?.icon}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={600}>
                {selectedActivity?.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedActivity?.duration}
              </Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" paragraph>
            {selectedActivity?.description}
          </Typography>

          {/* Timer */}
          <Box sx={{ textAlign: 'center', my: 3 }}>
            <Typography variant="h2" fontWeight={700} color={selectedActivity?.color}>
              {formatTime(duration - currentTime)}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={(currentTime / duration) * 100}
              sx={{
                height: 8,
                borderRadius: 4,
                mt: 2,
                '& .MuiLinearProgress-bar': {
                  background: `linear-gradient(135deg, ${selectedActivity?.color} 0%, ${selectedActivity?.color}80 100%)`,
                },
              }}
            />
          </Box>

          {/* Instructions */}
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Instructions:
          </Typography>
          <List dense>
            {selectedActivity?.instructions.map((instruction, index) => (
              <ListItem key={index}>
                <ListItemAvatar>
                  <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem', bgcolor: selectedActivity?.color }}>
                    {index + 1}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary={instruction} />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Box sx={{ display: 'flex', gap: 1, width: '100%', justifyContent: 'center' }}>
            <IconButton
              onClick={() => setIsMuted(!isMuted)}
              sx={{ color: isMuted ? '#ef4444' : '#6366f1' }}
            >
              {isMuted ? <VolumeOff /> : <VolumeUp />}
            </IconButton>
            {!isPlaying ? (
              <Button
                variant="contained"
                onClick={handleStartActivity}
                startIcon={<PlayArrow />}
                sx={{
                  background: `linear-gradient(135deg, ${selectedActivity?.color} 0%, ${selectedActivity?.color}80 100%)`,
                }}
              >
                Start
              </Button>
            ) : (
              <Button
                variant="outlined"
                onClick={handlePauseActivity}
                startIcon={<Pause />}
              >
                Pause
              </Button>
            )}
            <Button
              variant="outlined"
              onClick={handleStopActivity}
              startIcon={<Stop />}
              color="error"
            >
              Stop
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Wellness; 
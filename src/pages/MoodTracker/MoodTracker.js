import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Chip,
  Grid,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  SentimentSatisfiedAlt,
  SentimentSatisfied,
  SentimentNeutral,
  SentimentDissatisfied,
  SentimentVeryDissatisfied,
  Add,
  History,
  Tag,
  Edit,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useMoodStore } from '../../store/moodStore';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [context, setContext] = useState('');
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  const { moodEntries, addMoodEntry } = useMoodStore();

  const moodOptions = [
    {
      emoji: '😊',
      label: 'Great!',
      score: 5,
      color: '#10b981',
      description: 'Feeling amazing and positive',
    },
    {
      emoji: '🙂',
      label: 'Good',
      score: 4,
      color: '#3b82f6',
      description: 'Feeling pretty good',
    },
    {
      emoji: '😐',
      label: 'Okay',
      score: 3,
      color: '#f59e0b',
      description: 'Feeling neutral',
    },
    {
      emoji: '😔',
      label: 'Not great',
      score: 2,
      color: '#f97316',
      description: 'Feeling a bit down',
    },
    {
      emoji: '😢',
      label: 'Struggling',
      score: 1,
      color: '#ef4444',
      description: 'Having a tough time',
    },
  ];

  const commonTags = [
    'Work', 'Family', 'Health', 'Exercise', 'Sleep', 'Social', 'Creative', 'Nature',
    'Music', 'Food', 'Travel', 'Learning', 'Stress', 'Anxiety', 'Gratitude', 'Love'
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = () => {
    if (!selectedMood) {
      toast.error('Please select a mood');
      return;
    }

    const entry = {
      moodScore: selectedMood.score,
      moodLabel: selectedMood.label,
      moodEmoji: selectedMood.emoji,
      context: context.trim(),
      tags: tags,
    };

    addMoodEntry(entry);
    
    // Reset form
    setSelectedMood(null);
    setContext('');
    setTags([]);
    
    toast.success('Mood recorded successfully! 📝');
  };

  const getMoodColor = (score) => {
    if (score >= 4) return '#10b981';
    if (score >= 3) return '#f59e0b';
    return '#ef4444';
  };

  const getMoodEmoji = (score) => {
    const mood = moodOptions.find(m => m.score === score);
    return mood ? mood.emoji : '😐';
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              Track Your Mood
            </Typography>
            <Typography variant="body1" color="text.secondary">
              How are you feeling right now?
            </Typography>
          </Box>
          <IconButton
            onClick={() => setShowHistory(true)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
              },
            }}
          >
            <History />
          </IconButton>
        </Box>
      </motion.div>

      {/* Mood Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Select your mood
            </Typography>
            
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {moodOptions.map((mood) => (
                <Grid item xs={6} sm={4} md={2.4} key={mood.score}>
                  <Card
                    sx={{
                      cursor: 'pointer',
                      border: selectedMood?.score === mood.score ? `2px solid ${mood.color}` : '2px solid transparent',
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                      },
                    }}
                    onClick={() => handleMoodSelect(mood)}
                  >
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Typography variant="h2" sx={{ mb: 1 }}>
                        {mood.emoji}
                      </Typography>
                      <Typography variant="body1" fontWeight={500} gutterBottom>
                        {mood.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                        {mood.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* Context Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              What's on your mind?
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Add some context to help understand your mood better
            </Typography>
            
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Tell us what happened today, what you're thinking about, or anything else that's affecting your mood..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              variant="outlined"
              sx={{ mb: 3 }}
            />

            {/* Tags */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" fontWeight={500} gutterBottom>
                <Tag sx={{ mr: 1, verticalAlign: 'middle', fontSize: '1rem' }} />
                Add tags (optional)
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                {tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onDelete={() => handleRemoveTag(tag)}
                    color="primary"
                    size="small"
                  />
                ))}
              </Box>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                {commonTags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onClick={() => !tags.includes(tag) && setTags([...tags, tag])}
                    variant={tags.includes(tag) ? "filled" : "outlined"}
                    size="small"
                    sx={{
                      cursor: 'pointer',
                      '&:hover': {
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      },
                    }}
                  />
                ))}
              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  placeholder="Add custom tag"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  sx={{ flexGrow: 1 }}
                />
                <Button
                  variant="outlined"
                  onClick={handleAddTag}
                  disabled={!newTag.trim()}
                >
                  Add
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleSubmit}
          disabled={!selectedMood}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
            },
            '&:disabled': {
              background: 'rgba(0,0,0,0.12)',
            },
          }}
        >
          Record My Mood
        </Button>
      </motion.div>

      {/* Mood History Dialog */}
      <Dialog
        open={showHistory}
        onClose={() => setShowHistory(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={600}>
              Mood History
            </Typography>
            <IconButton onClick={() => setShowHistory(false)}>
              <Edit />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {moodEntries.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No mood entries yet
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Start tracking your mood to see your history here
              </Typography>
            </Box>
          ) : (
            <List>
              {moodEntries
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, 10)
                .map((entry, index) => (
                  <React.Fragment key={entry.id}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar
                          sx={{
                            background: `linear-gradient(135deg, ${getMoodColor(entry.moodScore)} 0%, ${getMoodColor(entry.moodScore)}80 100%)`,
                            fontSize: '1.5rem',
                          }}
                        >
                          {entry.moodEmoji || getMoodEmoji(entry.moodScore)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body1" fontWeight={500}>
                              {entry.moodLabel || `Mood: ${entry.moodScore}/5`}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {format(new Date(entry.timestamp), 'MMM d, h:mm a')}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box>
                            {entry.context && (
                              <Typography variant="body2" sx={{ mb: 1 }}>
                                {entry.context}
                              </Typography>
                            )}
                            {entry.tags && entry.tags.length > 0 && (
                              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                {entry.tags.map((tag) => (
                                  <Chip
                                    key={tag}
                                    label={tag}
                                    size="small"
                                    variant="outlined"
                                    sx={{ fontSize: '0.75rem' }}
                                  />
                                ))}
                              </Box>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < moodEntries.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
            </List>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowHistory(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MoodTracker; 
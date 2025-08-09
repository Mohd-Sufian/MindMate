import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  Avatar,
  IconButton,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Edit,
  Add,
  History,
  Lightbulb,
  EmojiEmotions,
  Book,
  Mic,
  MicOff,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const journalPrompts = [
    {
      id: 1,
      text: "What made you smile today?",
      category: "gratitude",
      emoji: "😊",
    },
    {
      id: 2,
      text: "What's something you're looking forward to?",
      category: "future",
      emoji: "🎯",
    },
    {
      id: 3,
      text: "Describe a challenge you're facing and how you feel about it.",
      category: "challenges",
      emoji: "💪",
    },
    {
      id: 4,
      text: "What's something you learned about yourself recently?",
      category: "self-reflection",
      emoji: "🧠",
    },
    {
      id: 5,
      text: "Write about a person who has positively impacted your life.",
      category: "relationships",
      emoji: "❤️",
    },
    {
      id: 6,
      text: "What would you tell your future self?",
      category: "future",
      emoji: "📝",
    },
    {
      id: 7,
      text: "Describe your ideal day from start to finish.",
      category: "goals",
      emoji: "✨",
    },
    {
      id: 8,
      text: "What's something you're grateful for right now?",
      category: "gratitude",
      emoji: "🙏",
    },
  ];

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    setCurrentEntry('');
  };

  const handleSaveEntry = () => {
    if (!currentEntry.trim()) {
      toast.error('Please write something before saving');
      return;
    }

    const newEntry = {
      id: Date.now(),
      content: currentEntry,
      prompt: selectedPrompt,
      timestamp: new Date().toISOString(),
      mood: null, // Could be linked to mood tracking
    };

    setEntries([newEntry, ...entries]);
    setCurrentEntry('');
    setSelectedPrompt(null);
    toast.success('Journal entry saved! 📝');
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    // In a real app, this would integrate with speech-to-text API
    toast.info('Voice recording feature coming soon! 🎤');
  };

  const getPromptColor = (category) => {
    const colors = {
      gratitude: '#10b981',
      future: '#6366f1',
      challenges: '#f59e0b',
      'self-reflection': '#8b5cf6',
      relationships: '#ef4444',
      goals: '#06b6d4',
    };
    return colors[category] || '#6b7280';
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
              Journal
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Reflect, write, and grow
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

      {/* Writing Prompts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Lightbulb sx={{ mr: 1, color: '#f59e0b' }} />
              <Typography variant="h6" fontWeight={600}>
                Writing Prompts
              </Typography>
            </Box>
            
            <Grid container spacing={2}>
              {journalPrompts.map((prompt) => (
                <Grid item xs={12} sm={6} key={prompt.id}>
                  <Card
                    sx={{
                      cursor: 'pointer',
                      border: selectedPrompt?.id === prompt.id ? `2px solid ${getPromptColor(prompt.category)}` : '2px solid transparent',
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      },
                    }}
                    onClick={() => handlePromptSelect(prompt)}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="h4">{prompt.emoji}</Typography>
                        <Typography variant="body2" fontWeight={500}>
                          {prompt.text}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* Journal Entry */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Book sx={{ mr: 1, color: '#6366f1' }} />
              <Typography variant="h6" fontWeight={600}>
                {selectedPrompt ? `Writing about: ${selectedPrompt.text}` : 'Free Write'}
              </Typography>
            </Box>

            {selectedPrompt && (
              <Box sx={{ mb: 3, p: 2, bgcolor: 'rgba(99, 102, 241, 0.05)', borderRadius: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Prompt:</strong> {selectedPrompt.text}
                </Typography>
              </Box>
            )}

            <TextField
              fullWidth
              multiline
              rows={8}
              placeholder={
                selectedPrompt 
                  ? `Start writing about: ${selectedPrompt.text}`
                  : "Write whatever's on your mind..."
              }
              value={currentEntry}
              onChange={(e) => setCurrentEntry(e.target.value)}
              variant="outlined"
              sx={{ mb: 3 }}
            />

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                variant="contained"
                onClick={handleSaveEntry}
                disabled={!currentEntry.trim()}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                  },
                }}
              >
                <Add sx={{ mr: 1 }} />
                Save Entry
              </Button>
              
              <IconButton
                onClick={handleVoiceRecord}
                sx={{
                  color: isRecording ? '#ef4444' : '#6366f1',
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  },
                }}
              >
                {isRecording ? <MicOff /> : <Mic />}
              </IconButton>
              
              {currentEntry.length > 0 && (
                <Typography variant="body2" color="text.secondary">
                  {currentEntry.length} characters
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Book sx={{ fontSize: 40, color: '#6366f1', mb: 1 }} />
                <Typography variant="h4" fontWeight={600} color="#6366f1">
                  {entries.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Journal Entries
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <EmojiEmotions sx={{ fontSize: 40, color: '#f59e0b', mb: 1 }} />
                <Typography variant="h4" fontWeight={600} color="#f59e0b">
                  {entries.filter(e => e.prompt?.category === 'gratitude').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Gratitude Entries
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Journal History Dialog */}
      <Dialog
        open={showHistory}
        onClose={() => setShowHistory(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight={600}>
            Journal History
          </Typography>
        </DialogTitle>
        <DialogContent>
          {entries.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No journal entries yet
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Start writing to see your journal history here
              </Typography>
            </Box>
          ) : (
            <List>
              {entries.map((entry, index) => (
                <React.Fragment key={entry.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          background: entry.prompt 
                            ? `linear-gradient(135deg, ${getPromptColor(entry.prompt.category)} 0%, ${getPromptColor(entry.prompt.category)}80 100%)`
                            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          fontSize: '1.5rem',
                        }}
                      >
                        {entry.prompt?.emoji || '📝'}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body1" fontWeight={500}>
                            {entry.prompt?.text || 'Free Write'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {format(new Date(entry.timestamp), 'MMM d, h:mm a')}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            mt: 1,
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {entry.content}
                        </Typography>
                      }
                    />
                  </ListItem>
                  {index < entries.length - 1 && <Divider />}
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

export default Journal; 
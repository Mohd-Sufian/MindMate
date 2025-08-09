import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  IconButton,
  Chip,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Grid,
} from '@mui/material';
import {
  Send,
  Mic,
  MicOff,
  Psychology,
  EmojiEmotions,
  Spa,
  Lightbulb,
  SmartToy,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const AICompanion = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI wellness companion. I'm here to listen, support, and help you on your mental health journey. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date().toISOString(),
      type: 'greeting',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "I'm feeling anxious",
    "I'm stressed about work",
    "I'm having trouble sleeping",
    "I'm feeling down",
    "I need some motivation",
    "I want to practice gratitude",
  ];

  const wellnessSuggestions = [
    {
      title: 'Take a deep breath',
      description: 'Simple breathing exercise',
      icon: '🫁',
      action: 'breathing',
    },
    {
      title: '5-minute meditation',
      description: 'Quick mindfulness practice',
      icon: '🧘',
      action: 'meditation',
    },
    {
      title: 'Write in your journal',
      description: 'Express your thoughts',
      icon: '📝',
      action: 'journal',
    },
    {
      title: 'Go for a walk',
      description: 'Get some fresh air',
      icon: '🚶',
      action: 'walk',
    },
  ];

  const generateAIResponse = (userMessage) => {
    const responses = {
      anxiety: [
        "I understand anxiety can be really overwhelming. Remember, it's okay to feel this way. Have you tried taking a few deep breaths? Sometimes just focusing on your breath can help ground you.",
        "Anxiety often feels like it's taking over, but you're stronger than you think. What's one small thing you can do right now to help yourself feel a bit better?",
      ],
      stress: [
        "Work stress can be really challenging. It sounds like you're carrying a lot on your shoulders. What would it look like to give yourself permission to take a break?",
        "Stress can build up so gradually we don't even notice. You're doing great by recognizing it. What's one thing that usually helps you feel more relaxed?",
      ],
      sleep: [
        "Sleep issues can really affect everything else. Have you tried creating a calming bedtime routine? Sometimes just 10 minutes of quiet time before bed can make a big difference.",
        "Trouble sleeping is so common and frustrating. Your body might be trying to tell you something. What's been on your mind lately that might be keeping you up?",
      ],
      depression: [
        "I hear that you're feeling down, and I want you to know that your feelings are valid. You don't have to go through this alone. What would be most helpful for you right now?",
        "Depression can make everything feel heavy and hopeless. But you're here, and that takes strength. What's one small thing that used to bring you joy?",
      ],
      motivation: [
        "Sometimes motivation feels impossible to find. That's totally normal! What if we start with something tiny? What's one thing you could do that would make you feel even 1% better?",
        "You're not alone in feeling unmotivated. It's okay to start small. What's one thing you're curious about or interested in learning more about?",
      ],
      gratitude: [
        "Gratitude practice is such a powerful tool! What's one thing, no matter how small, that you're thankful for today?",
        "Practicing gratitude can really shift our perspective. What's something that made you smile recently, even if it was just for a moment?",
      ],
    };

    // Simple keyword matching for demo
    let category = 'general';
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
      category = 'anxiety';
    } else if (lowerMessage.includes('stress') || lowerMessage.includes('work')) {
      category = 'stress';
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('tired')) {
      category = 'sleep';
    } else if (lowerMessage.includes('down') || lowerMessage.includes('sad') || lowerMessage.includes('depressed')) {
      category = 'depression';
    } else if (lowerMessage.includes('motivation') || lowerMessage.includes('unmotivated')) {
      category = 'motivation';
    } else if (lowerMessage.includes('gratitude') || lowerMessage.includes('thankful')) {
      category = 'gratitude';
    }

    const categoryResponses = responses[category] || [
      "Thank you for sharing that with me. I'm here to listen and support you. How can I help you feel better right now?",
      "I appreciate you opening up to me. Your feelings are valid, and it's okay to not be okay. What would be most helpful for you in this moment?",
    ];

    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText);
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    setInputText(reply);
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    toast.info('Voice input feature coming soon! 🎤');
  };

  const handleWellnessSuggestion = (suggestion) => {
    const suggestionMessage = {
      id: Date.now(),
      text: `I think a ${suggestion.title.toLowerCase()} might help you right now. Would you like to try it?`,
      sender: 'ai',
      timestamp: new Date().toISOString(),
      type: 'suggestion',
      suggestion: suggestion,
    };

    setMessages(prev => [...prev, suggestionMessage]);
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              mr: 2,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            }}
          >
            <SmartToy />
          </Avatar>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
              AI Companion
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Your empathetic mental health companion
            </Typography>
          </Box>
        </Box>
      </motion.div>

      {/* Chat Messages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card sx={{ mb: 4, height: '60vh', overflow: 'hidden' }}>
          <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ flexGrow: 1, overflow: 'auto', mb: 2 }}>
              {messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: '70%',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1,
                    }}
                  >
                    {message.sender === 'ai' && (
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                        }}
                      >
                        <SmartToy />
                      </Avatar>
                    )}
                    <Paper
                      sx={{
                        p: 2,
                        backgroundColor: message.sender === 'user' 
                          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                          : 'rgba(99, 102, 241, 0.1)',
                        color: message.sender === 'user' ? 'white' : 'inherit',
                        borderRadius: 2,
                        maxWidth: '100%',
                      }}
                    >
                      <Typography variant="body1">
                        {message.text}
                      </Typography>
                      {message.suggestion && (
                        <Box sx={{ mt: 2 }}>
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Spa />}
                            sx={{
                              borderColor: message.sender === 'user' ? 'white' : '#6366f1',
                              color: message.sender === 'user' ? 'white' : '#6366f1',
                            }}
                          >
                            Try {message.suggestion.title}
                          </Button>
                        </Box>
                      )}
                    </Paper>
                    {message.sender === 'user' && (
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        }}
                      >
                        <EmojiEmotions />
                      </Avatar>
                    )}
                  </Box>
                </Box>
              ))}
              {isTyping && (
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    }}
                  >
                    <SmartToy />
                  </Avatar>
                  <Paper
                    sx={{
                      p: 2,
                      backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      AI is typing...
                    </Typography>
                  </Paper>
                </Box>
              )}
              <div ref={messagesEndRef} />
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Replies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Typography variant="h6" gutterBottom fontWeight={600}>
          Quick replies
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4 }}>
          {quickReplies.map((reply) => (
            <Chip
              key={reply}
              label={reply}
              onClick={() => handleQuickReply(reply)}
              variant="outlined"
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

      {/* Wellness Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Typography variant="h6" gutterBottom fontWeight={600}>
          Wellness suggestions
        </Typography>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {wellnessSuggestions.map((suggestion) => (
            <Grid item xs={6} sm={3} key={suggestion.action}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  },
                }}
                onClick={() => handleWellnessSuggestion(suggestion)}
              >
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h4" sx={{ mb: 1 }}>
                    {suggestion.icon}
                  </Typography>
                  <Typography variant="body2" fontWeight={500} gutterBottom>
                    {suggestion.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {suggestion.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Message Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="Share what's on your mind..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
            variant="outlined"
            sx={{ flexGrow: 1 }}
          />
          <IconButton
            onClick={handleVoiceInput}
            sx={{
              color: isRecording ? '#ef4444' : '#6366f1',
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              },
            }}
          >
            {isRecording ? <MicOff /> : <Mic />}
          </IconButton>
          <Button
            variant="contained"
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
              },
            }}
          >
            <Send />
          </Button>
        </Box>
      </motion.div>
    </Container>
  );
};

export default AICompanion; 
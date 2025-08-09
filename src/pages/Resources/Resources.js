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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import {
  Info,
  Phone,
  LocalHospital,
  Psychology,
  Book,
  VideoLibrary,
  Support,
  School,
  Favorite,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Resources = () => {
  const [selectedResource, setSelectedResource] = useState(null);
  const [showCrisisDialog, setShowCrisisDialog] = useState(false);

  const crisisResources = [
    {
      title: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 free and confidential support',
      available: '24/7',
      icon: '🆘',
    },
    {
      title: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free 24/7 crisis counseling via text',
      available: '24/7',
      icon: '💬',
    },
    {
      title: 'Emergency Services',
      number: '911',
      description: 'For immediate life-threatening emergencies',
      available: '24/7',
      icon: '🚨',
    },
  ];

  const mentalHealthArticles = [
    {
      id: 1,
      title: 'Understanding Anxiety: A Complete Guide',
      description: 'Learn about different types of anxiety and coping strategies',
      category: 'Anxiety',
      readTime: '5 min read',
      image: '🧠',
    },
    {
      id: 2,
      title: 'Building Resilience: 10 Practical Tips',
      description: 'Develop mental strength and bounce back from challenges',
      category: 'Resilience',
      readTime: '7 min read',
      image: '💪',
    },
    {
      id: 3,
      title: 'Mindful Living: Daily Practices for Wellness',
      description: 'Simple mindfulness techniques you can practice anywhere',
      category: 'Mindfulness',
      readTime: '4 min read',
      image: '🧘',
    },
    {
      id: 4,
      title: 'Sleep Hygiene: Better Sleep for Better Mental Health',
      description: 'Create healthy sleep habits for improved well-being',
      category: 'Sleep',
      readTime: '6 min read',
      image: '😴',
    },
    {
      id: 5,
      title: 'Managing Stress in the Digital Age',
      description: 'Navigate modern stressors with healthy coping mechanisms',
      category: 'Stress',
      readTime: '8 min read',
      image: '📱',
    },
    {
      id: 6,
      title: 'The Power of Gratitude in Mental Health',
      description: 'How practicing gratitude can transform your perspective',
      category: 'Gratitude',
      readTime: '5 min read',
      image: '🙏',
    },
  ];

  const selfHelpTools = [
    {
      title: 'Mood Tracker',
      description: 'Track your daily moods and identify patterns',
      icon: '📊',
      action: 'track',
    },
    {
      title: 'Breathing Exercises',
      description: 'Guided breathing techniques for relaxation',
      icon: '🫁',
      action: 'breathe',
    },
    {
      title: 'Gratitude Journal',
      description: 'Write down things you\'re thankful for',
      icon: '📝',
      action: 'journal',
    },
    {
      title: 'Meditation Timer',
      description: 'Set up meditation sessions with gentle reminders',
      icon: '⏰',
      action: 'meditate',
    },
  ];

  const professionalResources = [
    {
      title: 'Find a Therapist',
      description: 'Search for licensed mental health professionals in your area',
      icon: '👨‍⚕️',
      action: 'search',
    },
    {
      title: 'Online Therapy Platforms',
      description: 'Connect with therapists through secure video sessions',
      icon: '💻',
      action: 'online',
    },
    {
      title: 'Support Groups',
      description: 'Join communities of people with similar experiences',
      icon: '👥',
      action: 'groups',
    },
    {
      title: 'Mental Health Assessment',
      description: 'Take a screening to understand your mental health needs',
      icon: '📋',
      action: 'assessment',
    },
  ];

  const handleCrisisCall = (resource) => {
    toast.success(`Calling ${resource.title}... 📞`);
    // In a real app, this would initiate a phone call
  };

  const handleReadArticle = (article) => {
    setSelectedResource(article);
  };

  const handleToolAction = (tool) => {
    toast.info(`${tool.title} feature coming soon! 🚀`);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Anxiety: '#ef4444',
      Resilience: '#10b981',
      Mindfulness: '#6366f1',
      Sleep: '#8b5cf6',
      Stress: '#f59e0b',
      Gratitude: '#06b6d4',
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
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight={600}>
            Resources & Support
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find help, information, and professional support
          </Typography>
        </Box>
      </motion.div>

      {/* Crisis Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card sx={{ mb: 4, border: '2px solid #ef4444', background: 'rgba(239, 68, 68, 0.05)' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <LocalHospital sx={{ mr: 1, color: '#ef4444', fontSize: 32 }} />
              <Typography variant="h5" fontWeight={600} color="#ef4444">
                Crisis Support
              </Typography>
            </Box>
            <Typography variant="body1" paragraph>
              If you're in crisis or having thoughts of self-harm, help is available 24/7.
            </Typography>
            
            <Grid container spacing={2}>
              {crisisResources.map((resource, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <Card
                    sx={{
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      },
                    }}
                    onClick={() => handleCrisisCall(resource)}
                  >
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h3" sx={{ mb: 1 }}>
                        {resource.icon}
                      </Typography>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        {resource.title}
                      </Typography>
                      <Typography variant="h5" color="#ef4444" fontWeight={700} gutterBottom>
                        {resource.number}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {resource.description}
                      </Typography>
                      <Chip
                        label={resource.available}
                        size="small"
                        sx={{
                          mt: 1,
                          backgroundColor: '#ef4444',
                          color: 'white',
                        }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* Self-Help Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Typography variant="h5" gutterBottom fontWeight={600} sx={{ mb: 2 }}>
          Self-Help Tools
        </Typography>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {selfHelpTools.map((tool, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  },
                }}
                onClick={() => handleToolAction(tool)}
              >
                <CardContent sx={{ textAlign: 'center', py: 3 }}>
                  <Typography variant="h3" sx={{ mb: 2 }}>
                    {tool.icon}
                  </Typography>
                  <Typography variant="body1" fontWeight={500} gutterBottom>
                    {tool.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tool.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Mental Health Articles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Typography variant="h5" gutterBottom fontWeight={600} sx={{ mb: 2 }}>
          Mental Health Articles
        </Typography>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {mentalHealthArticles.map((article, index) => (
            <Grid item xs={12} sm={6} key={article.id}>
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
                  onClick={() => handleReadArticle(article)}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h2" sx={{ mr: 2 }}>
                        {article.image}
                      </Typography>
                      <Box>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {article.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" paragraph>
                          {article.description}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <Chip
                            label={article.category}
                            size="small"
                            sx={{
                              backgroundColor: `${getCategoryColor(article.category)}20`,
                              color: getCategoryColor(article.category),
                            }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {article.readTime}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Professional Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Typography variant="h5" gutterBottom fontWeight={600} sx={{ mb: 2 }}>
          Professional Resources
        </Typography>
        <Grid container spacing={2}>
          {professionalResources.map((resource, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h3" sx={{ mr: 2 }}>
                      {resource.icon}
                    </Typography>
                    <Box>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        {resource.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {resource.description}
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      borderColor: '#6366f1',
                      color: '#6366f1',
                      '&:hover': {
                        borderColor: '#4f46e5',
                        backgroundColor: 'rgba(99, 102, 241, 0.05)',
                      },
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Article Dialog */}
      <Dialog
        open={!!selectedResource}
        onClose={() => setSelectedResource(null)}
        maxWidth="md"
        fullWidth
      >
        {selectedResource && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h2">{selectedResource.image}</Typography>
                <Box>
                  <Typography variant="h6" fontWeight={600}>
                    {selectedResource.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedResource.readTime}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Typography variant="body1" paragraph>
                {selectedResource.description}
              </Typography>
              <Typography variant="body1" paragraph>
                This article would contain comprehensive information about {selectedResource.category.toLowerCase()}, 
                including practical tips, expert insights, and actionable strategies for improving mental health and well-being.
              </Typography>
              <Typography variant="body1" paragraph>
                The content would be written by mental health professionals and reviewed for accuracy and helpfulness.
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedResource(null)}>Close</Button>
              <Button
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                Save Article
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default Resources; 
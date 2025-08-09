import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  SentimentSatisfiedAlt,
  Favorite,
  Psychology,
  Spa,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const Onboarding = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    primaryGoal: '',
    currentMood: '',
    experienceLevel: '',
  });
  
  const { login, completeOnboarding } = useAuthStore();

  const steps = [
    'Welcome',
    'Tell us about yourself',
    'Your wellness goals',
    'Current state',
    'Get started',
  ];

  const wellnessGoals = [
    { label: 'Reduce stress & anxiety', icon: '🧘', value: 'stress' },
    { label: 'Improve sleep quality', icon: '😴', value: 'sleep' },
    { label: 'Boost mood & happiness', icon: '😊', value: 'mood' },
    { label: 'Build resilience', icon: '💪', value: 'resilience' },
    { label: 'Better focus & productivity', icon: '🎯', value: 'focus' },
    { label: 'Manage emotions', icon: '❤️', value: 'emotions' },
  ];

  const moodOptions = [
    { label: 'Great! 😊', value: 'great', score: 5 },
    { label: 'Good 🙂', value: 'good', score: 4 },
    { label: 'Okay 😐', value: 'okay', score: 3 },
    { label: 'Not great 😔', value: 'not_great', score: 2 },
    { label: 'Struggling 😢', value: 'struggling', score: 1 },
  ];

  const experienceLevels = [
    { label: 'New to wellness', value: 'beginner' },
    { label: 'Some experience', value: 'intermediate' },
    { label: 'Wellness enthusiast', value: 'advanced' },
  ];

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      // Complete onboarding
      login({
        name: formData.name,
        email: formData.email,
        age: formData.age,
        primaryGoal: formData.primaryGoal,
        currentMood: formData.currentMood,
        experienceLevel: formData.experienceLevel,
      });
      completeOnboarding();
      toast.success('Welcome to MindMate! 🎉');
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box textAlign="center" py={4}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    mx: 'auto',
                    mb: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontSize: '3rem',
                  }}
                >
                  🧠
                </Avatar>
              </motion.div>
              <Typography variant="h3" component="h1" gutterBottom fontWeight={700}>
                Welcome to MindMate
              </Typography>
              <Typography variant="h6" color="text.secondary" paragraph>
                Your personal mental health companion
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                Track your mood, discover personalized wellness activities, and build healthy habits 
                with AI-powered insights designed to support your mental well-being journey.
              </Typography>
            </Box>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box py={4}>
              <Typography variant="h4" gutterBottom fontWeight={600}>
                Tell us about yourself
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                This helps us personalize your experience
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  fullWidth
                  label="Your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  variant="outlined"
                />
                
                <TextField
                  fullWidth
                  label="Email address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  variant="outlined"
                />
                
                <TextField
                  fullWidth
                  label="Age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  variant="outlined"
                  inputProps={{ min: 13, max: 120 }}
                />
              </Box>
            </Box>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box py={4}>
              <Typography variant="h4" gutterBottom fontWeight={600}>
                What's your primary wellness goal?
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Choose the area you'd like to focus on most
              </Typography>
              
              <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                {wellnessGoals.map((goal) => (
                  <Card
                    key={goal.value}
                    sx={{
                      cursor: 'pointer',
                      border: formData.primaryGoal === goal.value ? '2px solid #6366f1' : '2px solid transparent',
                      '&:hover': {
                        border: '2px solid #6366f1',
                        transform: 'translateY(-2px)',
                      },
                    }}
                    onClick={() => handleInputChange('primaryGoal', goal.value)}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="h4">{goal.icon}</Typography>
                        <Typography variant="body1" fontWeight={500}>
                          {goal.label}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box py={4}>
              <Typography variant="h4" gutterBottom fontWeight={600}>
                How are you feeling today?
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                This helps us understand your starting point
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {moodOptions.map((mood) => (
                  <Card
                    key={mood.value}
                    sx={{
                      cursor: 'pointer',
                      border: formData.currentMood === mood.value ? '2px solid #6366f1' : '2px solid transparent',
                      '&:hover': {
                        border: '2px solid #6366f1',
                        transform: 'translateY(-2px)',
                      },
                    }}
                    onClick={() => handleInputChange('currentMood', mood.value)}
                  >
                    <CardContent>
                      <Typography variant="h6" fontWeight={500}>
                        {mood.label}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
              
              <Box sx={{ mt: 4 }}>
                <FormControl fullWidth>
                  <InputLabel>Wellness experience level</InputLabel>
                  <Select
                    value={formData.experienceLevel}
                    label="Wellness experience level"
                    onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
                  >
                    {experienceLevels.map((level) => (
                      <MenuItem key={level.value} value={level.value}>
                        {level.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box py={4} textAlign="center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 3,
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    fontSize: '2.5rem',
                  }}
                >
                  ✨
                </Avatar>
              </motion.div>
              
              <Typography variant="h4" gutterBottom fontWeight={600}>
                You're all set!
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Welcome to your personalized mental wellness journey. We're here to support you every step of the way.
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
                <Chip icon={<SentimentSatisfiedAlt />} label="Mood Tracking" color="primary" />
                <Chip icon={<Psychology />} label="AI Insights" color="primary" />
                <Chip icon={<Spa />} label="Wellness Activities" color="primary" />
              </Box>
            </Box>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="md" sx={{ minHeight: '100vh', py: 4 }}>
      <Paper 
        elevation={0}
        sx={{ 
          minHeight: 'calc(100vh - 64px)',
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        {/* Progress Stepper */}
        <Box sx={{ p: 3, borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        {/* Step Content */}
        <Box sx={{ p: 3 }}>
          {renderStepContent()}
        </Box>

        {/* Navigation Buttons */}
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between' }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>
          
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
              },
            }}
          >
            {activeStep === steps.length - 1 ? 'Get Started' : 'Next'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Onboarding; 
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
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Person,
  Settings,
  Notifications,
  Security,
  Help,
  Logout,
  Edit,
  Save,
  Cancel,
  DarkMode,
  Language,
  VolumeUp,
  VolumeOff,
  LocationOn,
  Email,
  Phone,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { useMoodStore } from '../../store/moodStore';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout, updateUser } = useAuthStore();
  const { moodEntries, currentStreak, longestStreak } = useMoodStore();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    age: user?.age || '',
  });
  
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    soundEffects: true,
    locationSharing: false,
    dataSharing: true,
  });

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleSettingChange = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting],
    }));
    toast.success(`${setting} ${settings[setting] ? 'disabled' : 'enabled'}`);
  };

  const handleEditSave = () => {
    updateUser(editData);
    setIsEditing(false);
    toast.success('Profile updated successfully! ✅');
  };

  const handleEditCancel = () => {
    setEditData({
      name: user?.name || '',
      email: user?.email || '',
      age: user?.age || '',
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    setShowLogoutDialog(false);
    toast.success('Logged out successfully 👋');
  };

  const getWellnessScore = () => {
    if (moodEntries.length === 0) return 0;
    const averageMood = moodEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / moodEntries.length;
    return Math.round((averageMood / 5) * 100);
  };

  const getMoodTrend = () => {
    if (moodEntries.length < 2) return 'stable';
    const recentEntries = moodEntries.slice(-7);
    const olderEntries = moodEntries.slice(-14, -7);
    
    if (recentEntries.length === 0 || olderEntries.length === 0) return 'stable';
    
    const recentAvg = recentEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / recentEntries.length;
    const olderAvg = olderEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / olderEntries.length;
    
    if (recentAvg > olderAvg + 0.5) return 'improving';
    if (recentAvg < olderAvg - 0.5) return 'declining';
    return 'stable';
  };

  const wellnessScore = getWellnessScore();
  const moodTrend = getMoodTrend();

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
            Profile & Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your account and preferences
          </Typography>
        </Box>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mr: 3,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontSize: '2rem',
                }}
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                {isEditing ? (
                  <Box>
                    <TextField
                      fullWidth
                      label="Name"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Age"
                      type="number"
                      value={editData.age}
                      onChange={(e) => setEditData({ ...editData, age: e.target.value })}
                    />
                  </Box>
                ) : (
                  <Box>
                    <Typography variant="h5" fontWeight={600} gutterBottom>
                      {user?.name || 'User'}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      {user?.email || 'user@example.com'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Age: {user?.age || 'Not specified'}
                    </Typography>
                  </Box>
                )}
              </Box>
              <Box>
                {isEditing ? (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton
                      onClick={handleEditSave}
                      sx={{ color: '#10b981' }}
                    >
                      <Save />
                    </IconButton>
                    <IconButton
                      onClick={handleEditCancel}
                      sx={{ color: '#ef4444' }}
                    >
                      <Cancel />
                    </IconButton>
                  </Box>
                ) : (
                  <IconButton
                    onClick={() => setIsEditing(true)}
                    sx={{ color: '#6366f1' }}
                  >
                    <Edit />
                  </IconButton>
                )}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Wellness Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={600} color="#6366f1">
                  {wellnessScore}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Wellness Score
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={600} color="#f59e0b">
                  {currentStreak}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Day Streak
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={600} color="#10b981">
                  {moodEntries.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Mood Entries
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight={600} color="#8b5cf6">
                  {longestStreak}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Best Streak
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Mood Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Your Mood Trend
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip
                label={moodTrend}
                color={
                  moodTrend === 'improving' ? 'success' :
                  moodTrend === 'declining' ? 'error' : 'default'
                }
                icon={
                  moodTrend === 'improving' ? <span>📈</span> :
                  moodTrend === 'declining' ? <span>📉</span> : <span>➡️</span>
                }
              />
              <Typography variant="body2" color="text.secondary">
                {moodTrend === 'improving' ? 'Your mood has been improving lately!' :
                 moodTrend === 'declining' ? 'Your mood has been declining. Consider reaching out for support.' :
                 'Your mood has been stable recently.'}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Settings
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <Notifications />
                </ListItemIcon>
                <ListItemText
                  primary="Push Notifications"
                  secondary="Receive reminders and updates"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={settings.notifications}
                    onChange={() => handleSettingChange('notifications')}
                  />
                </ListItemSecondaryAction>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemIcon>
                  <DarkMode />
                </ListItemIcon>
                <ListItemText
                  primary="Dark Mode"
                  secondary="Use dark theme"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={settings.darkMode}
                    onChange={() => handleSettingChange('darkMode')}
                  />
                </ListItemSecondaryAction>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemIcon>
                  {settings.soundEffects ? <VolumeUp /> : <VolumeOff />}
                </ListItemIcon>
                <ListItemText
                  primary="Sound Effects"
                  secondary="Play sounds for interactions"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={settings.soundEffects}
                    onChange={() => handleSettingChange('soundEffects')}
                  />
                </ListItemSecondaryAction>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemIcon>
                  <LocationOn />
                </ListItemIcon>
                <ListItemText
                  primary="Location Sharing"
                  secondary="Share location for local resources"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={settings.locationSharing}
                    onChange={() => handleSettingChange('locationSharing')}
                  />
                </ListItemSecondaryAction>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemIcon>
                  <Security />
                </ListItemIcon>
                <ListItemText
                  primary="Data Sharing"
                  secondary="Share anonymous data to improve the app"
                />
                <ListItemSecondaryAction>
                  <Switch
                    edge="end"
                    checked={settings.dataSharing}
                    onChange={() => handleSettingChange('dataSharing')}
                  />
                </ListItemSecondaryAction>
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </motion.div>

      {/* Account Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Account
            </Typography>
            <List>
              <ListItem button>
                <ListItemIcon>
                  <Security />
                </ListItemIcon>
                <ListItemText
                  primary="Privacy & Security"
                  secondary="Manage your privacy settings"
                />
              </ListItem>
              <Divider />
              <ListItem button>
                <ListItemIcon>
                  <Help />
                </ListItemIcon>
                <ListItemText
                  primary="Help & Support"
                  secondary="Get help and contact support"
                />
              </ListItem>
              <Divider />
              <ListItem button onClick={() => setShowLogoutDialog(true)}>
                <ListItemIcon>
                  <Logout />
                </ListItemIcon>
                <ListItemText
                  primary="Logout"
                  secondary="Sign out of your account"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </motion.div>

      {/* Logout Dialog */}
      <Dialog
        open={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight={600}>
            Confirm Logout
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to logout? Your data will be saved locally.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowLogoutDialog(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleLogout}
            variant="contained"
            color="error"
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Profile; 
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Paper, 
  Avatar, 
  Button, 
  Tabs, 
  Tab, 
  Chip, 
  LinearProgress, 
  AppBar, 
  Toolbar, 
  IconButton, 
  Menu, 
  MenuItem,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Badge
} from '@mui/material';
import { 
  User, 
  Mail, 
  Calendar, 
  Activity, 
  Users, 
  TrendingUp, 
  Code, 
  BookOpen, 
  Award, 
  Star, 
  MessageSquare,
  Clock,
  Heart,
  Share2,
  MoreVertical,
  Edit3,
  Settings,
  LogOut,
  Zap,
  Target,
  BarChart3,
  Shield
} from 'lucide-react';
import { format, subDays } from 'date-fns';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// Performance-heavy data generation
const generateActivityData = () => {
  const data = [];
  for (let i = 30; i >= 0; i--) {
    data.push({
      date: format(subDays(new Date(), i), 'MMM dd'),
      commits: Math.floor(Math.random() * 50) + 10,
      pullRequests: Math.floor(Math.random() * 15) + 2,
      reviews: Math.floor(Math.random() * 20) + 5,
      issues: Math.floor(Math.random() * 10) + 1,
    });
  }
  return data;
};

const generatePerformanceMetrics = () => [
  { name: 'React Performance', value: 92, color: '#3b82f6' },
  { name: 'Code Quality', value: 88, color: '#10b981' },
  { name: 'Security Score', value: 95, color: '#8b5cf6' },
  { name: 'Test Coverage', value: 78, color: '#f59e0b' },
  { name: 'Documentation', value: 85, color: '#ef4444' },
];

const generateAchievements = () => [
  { id: 1, name: 'Code Master', icon: Award, color: 'text-yellow-500', progress: 100 },
  { id: 2, name: 'Security Expert', icon: Shield, color: 'text-blue-500', progress: 85 },
  { id: 3, name: 'Team Player', icon: Users, color: 'text-green-500', progress: 92 },
  { id: 4, name: 'Innovation Leader', icon: Zap, color: 'text-purple-500', progress: 78 },
];

const generateRecentActivity = () => [
  ...Array(50).fill(null).map((_, i) => ({
    id: i + 1,
    type: ['commit', 'pull_request', 'review', 'issue', 'comment'][Math.floor(Math.random() * 5)],
    target: `Repository ${Math.floor(Math.random() * 20) + 1}`,
    description: `Performed action on feature branch or main repository`,
    time: `${Math.floor(Math.random() * 24) + 1} hours ago`,
    impact: Math.floor(Math.random() * 100) + 1,
  }))
];

const generateConnections = () => [
  ...Array(100).fill(null).map((_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    avatar: `https://i.pravatar.cc/50?img=${(i % 70) + 1}`,
    role: ['Developer', 'Designer', 'Manager', 'Architect', 'DevOps'][Math.floor(Math.random() * 5)],
    status: Math.random() > 0.3 ? 'online' : 'offline',
    reputation: Math.floor(Math.random() * 1000) + 100,
  }))
];

const ProfileApp = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [activityData, setActivityData] = useState([]);
  const [performanceMetrics, setPerformanceMetrics] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [connections, setConnections] = useState([]);
  const [showPerformanceOverlay, setShowPerformanceOverlay] = useState(false);

  // Simulate heavy data loading
  useEffect(() => {
    const loadHeavyData = async () => {
      // await new Promise(resolve => setTimeout(resolve, 1500)); // Artificial delay commented out

      // Load all heavy data
      setActivityData(generateActivityData());
      setPerformanceMetrics(generatePerformanceMetrics());
      setAchievements(generateAchievements());
      setRecentActivity(generateRecentActivity());
      setConnections(generateConnections());
      
      setIsLoading(false);
    };

    loadHeavyData();
  }, []);

  // Performance monitoring
  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        console.log(`${entry.name}: ${entry.duration}ms`);
      });
    });
    
    observer.observe({ entryTypes: ['measure', 'navigation'] });
    
    return () => observer.disconnect();
  }, []);

  const userProfile = {
    name: 'Alexandra Chen',
    username: 'alex_dev',
    email: 'alexandra.chen@example.com',
    avatar: 'https://i.pravatar.cc/150?img=68',
    bio: 'Senior Full-Stack Engineer specializing in secure micro-frontend architectures, cloud security, and performance optimization. Passionate about building scalable, maintainable systems.',
    location: 'San Francisco, CA',
    joinDate: 'March 2022',
    reputation: 2847,
  };

  if (isLoading) {
    return (
      <Box 
        sx={{ 
          minHeight: '100vh', 
          background: 'linear-gradient(135deg, #f0f9ff 0%, #f0fdf4 50%, #fef3c7 100%)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{
            width: 64,
            height: 64,
            border: '4px solid #3b82f6',
            borderTop: '4px solid transparent',
            borderRadius: '50%'
          }}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* Performance Overlay */}
      <AnimatePresence>
        {showPerformanceOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 16,
              right: 16,
              zIndex: 50
            }}
          >
            <Paper sx={{ p: 2, maxWidth: 300, bgcolor: 'grey.900', color: 'white' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                Performance Metrics
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body2">Components: 247</Typography>
                <Typography variant="body2">Bundle Size: 2.8MB</Typography>
                <Typography variant="body2">Render Time: 45ms</Typography>
                <Typography variant="body2">Memory: 124MB</Typography>
              </Box>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid #e5e7eb',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ minHeight: 64 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Code sx={{ width: 32, height: 32, color: 'primary.main' }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'grey.900' }}>
                Profile Micro-Frontend
              </Typography>
            </Box>
            
            <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton
                onClick={() => setShowPerformanceOverlay(!showPerformanceOverlay)}
                sx={{ borderRadius: 1 }}
              >
                <BarChart3 sx={{ width: 20, height: 20, color: 'grey.600' }} />
              </IconButton>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'grey.900' }}>
                    {userProfile.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'grey.500' }}>
                    Rep: {userProfile.reputation}
                  </Typography>
                </Box>
                <Avatar 
                  src={userProfile.avatar} 
                  alt="Profile"
                  sx={{ 
                    width: 40, 
                    height: 40,
                    border: '2px solid',
                    borderColor: 'primary.200'
                  }}
                />
              </Box>
            </Box>
          </Toolbar>
        </Container>
      </motion.header>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 3 }}>
        {/* Profile Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card sx={{ mb: 3, overflow: 'hidden' }}>
            <Box 
              sx={{ 
                background: 'linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)',
                p: 4,
                color: 'white'
              }}
            >
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'center', md: 'flex-start' },
                gap: { xs: 2, md: 4 }
              }}>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Avatar
                    src={userProfile.avatar}
                    alt="Profile"
                    sx={{ 
                      width: 128, 
                      height: 128,
                      border: '4px solid white',
                      boxShadow: 3
                    }}
                  />
                </motion.div>
                
                <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {userProfile.name}
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#bfdbfe', mb: 2 }}>
                    @{userProfile.username}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#dbeafe', mb: 3, maxWidth: 600 }}>
                    {userProfile.bio}
                  </Typography>
                  
                  <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 3,
                    justifyContent: { xs: 'center', md: 'flex-start' }
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Mail sx={{ width: 16, height: 16 }} />
                      <Typography variant="body2">{userProfile.email}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Calendar sx={{ width: 16, height: 16 }} />
                      <Typography variant="body2">Joined {userProfile.joinDate}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Star sx={{ width: 16, height: 16 }} />
                      <Typography variant="body2">Reputation: {userProfile.reputation}</Typography>
                    </Box>
                  </Box>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="contained" 
                      sx={{ 
                        bgcolor: 'white', 
                        color: 'primary.main',
                        '&:hover': { bgcolor: 'grey.100' }
                      }}
                      startIcon={<Edit3 sx={{ width: 16, height: 16 }} />}
                    >
                      Edit Profile
                    </Button>
                  </motion.div>
                </Box>
              </Box>
            </Box>
          </Card>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card sx={{ mb: 3 }}>
            <Box sx={{ p: 1, display: 'flex', gap: 1 }}>
              {['overview', 'activity', 'analytics', 'connections', 'achievements'].map((tab) => (
                <motion.div key={tab} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={() => setActiveTab(tab)}
                    variant={activeTab === tab ? 'contained' : 'text'}
                    sx={{
                      flex: 1,
                      py: 2,
                      px: 1,
                      borderRadius: 1,
                      fontWeight: 'medium',
                      backgroundColor: activeTab === tab ? 'primary.100' : 'transparent',
                      color: activeTab === tab ? 'primary.700' : 'grey.600',
                      '&:hover': {
                        backgroundColor: activeTab === tab ? 'primary.200' : 'grey.100'
                      }
                    }}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </Button>
                </motion.div>
              ))}
            </Box>
          </Card>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <Grid container spacing={3}>
                {/* Performance Metrics */}
                <Grid item xs={12} lg={8}>
                  <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}>
                    <Card sx={{ p: 3, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center' }}>
                        <BarChart3 sx={{ width: 20, height: 20, mr: 1, color: 'primary.main' }} />
                        Performance Metrics (30 Days)
                      </Typography>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={activityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <Tooltip />
                          <Area type="monotone" dataKey="commits" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                          <Area type="monotone" dataKey="pullRequests" stackId="1" stroke="#10b981" fill="#10b981" />
                          <Area type="monotone" dataKey="reviews" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </Card>
                  </motion.div>
                </Grid>

                {/* Quick Stats */}
                <Grid item xs={12} lg={4}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Card sx={{ 
                        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                        color: 'white',
                        p: 3
                      }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box>
                            <Typography variant="body2" sx={{ color: '#bfdbfe' }}>
                              Total Contributions
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                              1,247
                            </Typography>
                          </Box>
                          <TrendingUp sx={{ width: 32, height: 32, color: '#bfdbfe' }} />
                        </Box>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Card sx={{ 
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: 'white',
                        p: 3
                      }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box>
                            <Typography variant="body2" sx={{ color: '#a7f3d0' }}>
                              Active Days
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                              28/30
                            </Typography>
                          </Box>
                          <Activity sx={{ width: 32, height: 32, color: '#a7f3d0' }} />
                        </Box>
                      </Card>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Card sx={{ 
                        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        color: 'white',
                        p: 3
                      }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box>
                            <Typography variant="body2" sx={{ color: '#fef3c7' }}>
                              Security Score
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                              95%
                            </Typography>
                          </Box>
                          <Shield sx={{ width: 32, height: 32, color: '#fef3c7' }} />
                        </Box>
                      </Card>
                    </motion.div>
                  </Box>
                </Grid>
              </Grid>
            )}

            {activeTab === 'activity' && (
              <Card sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Recent Activity
                </Typography>
                <Box sx={{ maxHeight: 400, overflowY: 'auto' }}>
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card 
                        sx={{ 
                          p: 2, 
                          mb: 1, 
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'grey.50' },
                          transition: 'background-color 0.2s'
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'grey.900' }}>
                              {activity.description}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'grey.500' }}>
                              {activity.target} • {activity.time}
                            </Typography>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="caption" sx={{ fontWeight: 'medium', color: 'primary.main' }}>
                              Impact: {activity.impact}
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </motion.div>
                  ))}
                </Box>
              </Card>
            )}

            {activeTab === 'analytics' && (
              <Grid container spacing={3}>
                <Grid item xs={12} lg={6}>
                  <motion.div>
                    <Card sx={{ p: 3, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                        Skills Distribution
                      </Typography>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={performanceMetrics}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${name}: ${value}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {performanceMetrics.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </Card>
                  </motion.div>
                </Grid>

                <Grid item xs={12} lg={6}>
                  <motion.div>
                    <Card sx={{ p: 3, height: '100%' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                        Weekly Progress
                      </Typography>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={activityData.slice(-7)}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="commits" fill="#3b82f6" />
                          <Bar dataKey="pullRequests" fill="#10b981" />
                        </BarChart>
                      </ResponsiveContainer>
                    </Card>
                  </motion.div>
                </Grid>
              </Grid>
            )}

            {activeTab === 'connections' && (
              <Card sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Network ({connections.length})
                  </Typography>
                  <TextField
                    size="small"
                    placeholder="Search connections..."
                    sx={{ minWidth: 200 }}
                  />
                </Box>
                <Grid container spacing={2}>
                  {connections.slice(0, 30).map((connection) => (
                    <Grid item xs={12} sm={6} lg={4} key={connection.id}>
                      <motion.div whileHover={{ scale: 1.02 }}>
                        <Card 
                          sx={{ 
                            p: 2, 
                            cursor: 'pointer',
                            border: '1px solid',
                            borderColor: 'grey.200',
                            '&:hover': { borderColor: 'primary.300' },
                            transition: 'border-color 0.2s'
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{ position: 'relative' }}>
                              <Avatar
                                src={connection.avatar}
                                alt={connection.name}
                                sx={{ width: 48, height: 48 }}
                              />
                              <Box sx={{
                                position: 'absolute',
                                bottom: 0,
                                right: 0,
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                border: '2px solid white',
                                bgcolor: connection.status === 'online' ? 'success.main' : 'grey.400'
                              }} />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'grey.900' }}>
                                {connection.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'grey.500' }}>
                                {connection.role}
                              </Typography>
                            </Box>
                          </Box>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </Card>
            )}

            {activeTab === 'achievements' && (
              <Grid container spacing={2}>
                {achievements.map((achievement) => (
                  <Grid item xs={12} sm={6} lg={3} key={achievement.id}>
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Card sx={{ p: 3, textAlign: 'center' }}>
                        <achievement.icon sx={{ 
                          width: 48, 
                          height: 48, 
                          mx: 'auto', 
                          mb: 2,
                          color: achievement.color.replace('text-', '')
                        }} />
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: 'grey.900' }}>
                          {achievement.name}
                        </Typography>
                        <Box sx={{ width: '100%', bgcolor: 'grey.200', borderRadius: 1, height: 8 }}>
                          <Box
                            sx={{
                              background: 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)',
                              height: '100%',
                              borderRadius: 1,
                              width: `${achievement.progress}%`
                            }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: 'grey.500', mt: 1, display: 'block' }}>
                          {achievement.progress}% Complete
                        </Typography>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </Box>
  );
};

export default ProfileApp;

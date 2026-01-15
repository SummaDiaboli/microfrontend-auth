import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Shield, Home, User, ShoppingCart, LogOut, Settings, ChevronDown,
  Activity, AlertTriangle, Eye, EyeOff, Zap
} from 'lucide-react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Paper,
  TextField,
  IconButton,
  Menu as MuiMenu,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Avatar,
  Badge,
  LinearProgress,
  Divider,
  Drawer
} from '@mui/material';
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

const ProfilePage = lazy(() => import('profile_app/ProfilePage'));
const ShopPage = lazy(() => import('shop_app/ShopPage'));

// Corrected useAuth hook
const useAuth = () => {
    // Start with null to represent a "loading" state
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        const checkUser = async () => {
            try {
                // This call will succeed only if the browser sends a valid HttpOnly cookie
                const response = await fetch('http://localhost:3004/protected', {credentials: 'include'});
                setIsAuthenticated(response.ok);
            } catch (error) {
                // If the fetch fails (e.g., network error), assume not authenticated
                setIsAuthenticated(false);
            }
        };
        checkUser();
    }, []);

    // Return null while checking, then true or false
    return isAuthenticated;
};

// Corrected ProtectedRoute component
const ProtectedRoute = () => {
    const isAuth = useAuth();
    const location = useLocation();

    // While authentication status is being checked, show a loading message
    if (isAuth === null) {
        return (
            <Box sx={{ 
                minHeight: '100vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
            }}>
                <Typography variant="h6">Loading session...</Typography>
            </Box>
        );
    }

    // Once checked, either render the protected content or redirect to login
    return isAuth ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
};

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:3004/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include', // Important for the server to set the cookie on our domain
                body: JSON.stringify({ username, password }),
            });
            if (!response.ok) throw new Error('Login failed');
            
            // On success, simply redirect. The cookie is handled by the browser.
            // The useAuth hook on the next page load will verify the session.
            window.location.href = '/';
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Box sx={{ 
            minHeight: '100vh',
            bgcolor: '#f0f9ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{ width: '100%', maxWidth: 448 }}
            >
                <Paper
                    sx={{
                        overflow: 'hidden',
                        borderRadius: 3
                    }}
                    elevation={24}
                >
                    <Box sx={{ 
                        bgcolor: 'primary.main',
                        p: 4,
                        textAlign: 'center'
                    }}>
                        <Box sx={{
                            width: 64,
                            height: 64,
                            bgcolor: 'white',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2
                        }}>
                            <Shield sx={{ width: 32, height: 32, color: 'primary.main' }} />
                        </Box>
                        <Typography variant="h3" sx={{ color: 'white', fontWeight: 'bold', mb: 1 }}>
                            Welcome Back
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#dbeafe' }}>
                            HttpOnly Cookies Authentication
                        </Typography>
                    </Box>

                    <Box component="form" onSubmit={handleSubmit} sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#374151', mb: 1, display: 'block' }}>
                                Username
                            </Typography>
                            <TextField
                                fullWidth
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                                size="small"
                            />
                        </Box>

                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#374151', mb: 1, display: 'block' }}>
                                Password
                            </Typography>
                            <Box sx={{ position: 'relative' }}>
                                <TextField
                                    fullWidth
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    size="small"
                                    InputProps={{
                                        sx: { pr: 6 }
                                    }}
                                />
                                <IconButton
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    sx={{
                                        position: 'absolute',
                                        right: 8,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#9ca3af'
                                    }}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </IconButton>
                            </Box>
                        </Box>

                        <motion.div whileHover={{ scale: isLoading ? 1 : 1.02 }} whileTap={{ scale: isLoading ? 1 : 0.98 }}>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                disabled={isLoading}
                                sx={{
                                    py: 1.5,
                                    opacity: isLoading ? 0.5 : 1,
                                    '&:disabled': { cursor: 'not-allowed' }
                                }}
                            >
                                {isLoading ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box sx={{
                                            animation: 'spin 1s linear infinite',
                                            border: '2px solid white',
                                            borderTop: '2px solid transparent',
                                            borderRadius: '50%',
                                            width: 20,
                                            height: 20,
                                            mr: 1
                                        }} />
                                        Signing in...
                                    </Box>
                                ) : (
                                    'Sign In'
                                )}
                            </Button>
                        </motion.div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Paper sx={{
                                    bgcolor: '#fef2f2',
                                    border: '1px solid #fecaca',
                                    color: '#991b1b',
                                    p: 2,
                                    display: 'flex',
                                    alignItems: 'center'
                                }}>
                                    <AlertTriangle sx={{ width: 20, height: 20, mr: 1, flexShrink: 0 }} />
                                    <Typography variant="body2">{error}</Typography>
                                </Paper>
                            </motion.div>
                        )}
                    </Box>
                </Paper>
            </motion.div>
        </Box>
    );
};

const PerformanceMonitor = () => {
    const [metrics, setMetrics] = useState({});

    useEffect(() => {
        const handleWebVitals = (metric) => {
            setMetrics(prev => ({ ...prev, [metric.name]: metric.value }));
        };

        onCLS(handleWebVitals);
        onFID(handleWebVitals);
        onFCP(handleWebVitals);
        onLCP(handleWebVitals);
        onTTFB(handleWebVitals);
    }, []);

    return (
        <Box sx={{
            position: 'fixed',
            bottom: 2,
            right: 2,
            zIndex: 50
        }}>
            <Paper sx={{
                bgcolor: 'grey.900',
                color: 'white',
                p: 2,
                width: 256,
                border: '1px solid',
                borderColor: 'grey.700'
            }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1.5 }}>
                    Performance Metrics
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, fontSize: '14px' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">CLS:</Typography>
                        <Typography variant="body2">{metrics.CLS?.toFixed(3) || '0.000'}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">FID:</Typography>
                        <Typography variant="body2">{metrics.FID?.toFixed(0) || '0'}ms</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">FCP:</Typography>
                        <Typography variant="body2">{metrics.FCP?.toFixed(0) || '0'}ms</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">LCP:</Typography>
                        <Typography variant="body2">{metrics.LCP?.toFixed(0) || '0'}ms</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">TTFB:</Typography>
                        <Typography variant="body2">{metrics.TTFB?.toFixed(0) || '0'}ms</Typography>
                    </Box>
                </Box>
                <Divider sx={{ mt: 1.5, mb: 1, bgcolor: 'grey.700' }} />
                <Typography variant="caption" sx={{ color: 'grey.400' }}>
                    HttpOnly Cookies Pattern
                </Typography>
            </Paper>
        </Box>
    );
};

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const isAuth = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await fetch('http://localhost:3004/logout', { 
                method: 'POST',
                credentials: 'include' 
            });
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            // On logout, redirect to login page
            navigate('/login');
        }
    };

    const navItems = [
        { to: '/', icon: Home, label: 'Home', active: true },
        { to: '/profile', icon: User, label: 'Profile', active: isAuth },
        { to: '/shop', icon: ShoppingCart, label: 'Shop', active: isAuth },
    ];

    return (
        <AppBar 
            position="sticky" 
            sx={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(8px)',
                borderBottom: '1px solid',
                borderColor: 'grey.200',
                color: 'grey.900',
                boxShadow: 'none'
            }}
        >
            <Container maxWidth="xl">
                <Toolbar sx={{ minHeight: 64 }}>
                    {/* Logo */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box sx={{
                                width: 40,
                                height: 40,
                                bgcolor: 'primary.main',
                                borderRadius: 1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Shield sx={{ width: 24, height: 24, color: 'white' }} />
                            </Box>
                            <Box>
                                <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 'bold', color: 'grey.900' }}>
                                    Auth Testbed
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'grey.500' }}>
                                    HttpOnly Cookies Pattern
                                </Typography>
                            </Box>
                        </Box>

                        {/* Desktop Navigation */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
                            {navItems.map((item) => {
                                if (!item.active) return null;
                                const Icon = item.icon;
                                return (
                                    <Button
                                        key={item.to}
                                        component={Link}
                                        to={item.to}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5,
                                            px: 2,
                                            py: 1,
                                            borderRadius: 1,
                                            color: 'grey.600',
                                            '&:hover': { bgcolor: 'grey.100' }
                                        }}
                                    >
                                        <Icon sx={{ width: 16, height: 16 }} />
                                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                            {item.label}
                                        </Typography>
                                    </Button>
                                );
                            })}
                        </Box>
                    </Box>

                    {/* Right Side */}
                    <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
                        {isAuth ? (
                            <Box sx={{ position: 'relative' }}>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <IconButton
                                        onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            p: 1,
                                            borderRadius: 1,
                                            bgcolor: 'transparent'
                                        }}
                                    >
                                        <Avatar sx={{
                                            width: 32,
                                            height: 32,
                                            bgcolor: 'primary.main'
                                        }}>
                                            <User sx={{ width: 16, height: 16, color: 'white' }} />
                                        </Avatar>
                                        <ChevronDown 
                                            sx={{ 
                                                width: 16, 
                                                height: 16, 
                                                color: 'grey.600',
                                                transform: showProfileDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.2s'
                                            }} 
                                        />
                                    </IconButton>
                                </motion.div>

                                <AnimatePresence>
                                    {showProfileDropdown && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            style={{
                                                position: 'absolute',
                                                right: 0,
                                                top: 40,
                                                zIndex: 50
                                            }}
                                        >
                                            <Paper sx={{
                                                width: 192,
                                                borderRadius: 1,
                                                border: '1px solid',
                                                borderColor: 'grey.200'
                                            }}>
                                                <MenuItem
                                                    component={Link}
                                                    to="/settings"
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 1,
                                                        textDecoration: 'none',
                                                        color: 'grey.900',
                                                        '&:hover': { bgcolor: 'grey.100' }
                                                    }}
                                                >
                                                    <Settings size={16} />
                                                    <Typography variant="body2">Settings</Typography>
                                                </MenuItem>
                                                <MenuItem
                                                    onClick={handleLogout}
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 1,
                                                        color: 'error.main',
                                                        '&:hover': { bgcolor: 'error.light', color: 'error.dark' }
                                                    }}
                                                >
                                                    <LogOut size={16} />
                                                    <Typography variant="body2">Logout</Typography>
                                                </MenuItem>
                                            </Paper>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Box>
                        ) : (
                            <Button
                                component={Link}
                                to="/login"
                                variant="contained"
                                startIcon={<Shield size={16} />}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    fontSize: '14px',
                                    fontWeight: 500
                                }}
                            >
                                Sign In
                            </Button>
                        )}

                        {/* Mobile Menu Toggle */}
                        <IconButton
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            sx={{ 
                                display: { xs: 'flex', md: 'none' },
                                borderRadius: 1,
                                '&:hover': { bgcolor: 'grey.100' }
                            }}
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </IconButton>
                    </Box>
                </Toolbar>

                {/* Mobile Menu */}
                <Drawer
                    anchor="top"
                    open={isMobileMenuOpen}
                    onClose={() => setIsMobileMenuOpen(false)}
                    sx={{ 
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { 
                            borderBottomLeftRadius: 0, 
                            borderBottomRightRadius: 0 
                        }
                    }}
                >
                    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        {navItems.map((item) => {
                            if (!item.active) return null;
                            const Icon = item.icon;
                            return (
                                <Button
                                    key={item.to}
                                    component={Link}
                                    to={item.to}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        px: 2,
                                        py: 2,
                                        borderRadius: 1,
                                        color: 'grey.600',
                                        bgcolor: 'transparent',
                                        justifyContent: 'flex-start'
                                    }}
                                >
                                    <Icon sx={{ width: 20, height: 20 }} />
                                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                        {item.label}
                                    </Typography>
                                </Button>
                            );
                        })}
                    </Box>
                </Drawer>
            </Container>
        </AppBar>
    );
};

const HomePage = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeSessions: 0,
        securityScore: 0,
        performance: 0
    });

    useEffect(() => {
        // Simulate loading stats
        const loadStats = async () => {
            // await new Promise(resolve => setTimeout(resolve, 1000)); // Artificial delay commented out
            setStats({
                totalUsers: Math.floor(Math.random() * 10000) + 1000,
                activeSessions: Math.floor(Math.random() * 500) + 100,
                securityScore: Math.floor(Math.random() * 30) + 70,
                performance: Math.floor(Math.random() * 20) + 80
            });
        };

        loadStats();
    }, []);

    return (
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 4 }}>
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '64px' }}
            >
                <Box sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'primary.100',
                    color: 'primary.700',
                    px: 2,
                    py: 1,
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: 600,
                    mb: 3
                }}>
                    <Shield size={16} />
                    <Typography variant="body2">HttpOnly Cookies Authentication Pattern</Typography>
                </Box>
                
                <Typography 
                    variant="h1" 
                    sx={{
                        fontSize: { xs: '3rem', md: '3.75rem' },
                        fontWeight: 'bold',
                        color: 'grey.900',
                        mb: 2
                    }}
                >
                    Welcome to
                    <Typography component="span" variant="h1" sx={{ color: 'primary.main' }}>
                        {' '}Authentication Testbed
                    </Typography>
                </Typography>
                
                <Typography 
                    variant="h6" 
                    sx={{ 
                        color: 'grey.600', 
                        mb: 4, 
                        maxWidth: 800, 
                        mx: 'auto'
                    }}
                >
                    Experience and evaluate different authentication patterns in micro-frontend architectures. 
                    Explore secure, scalable, and performant implementations.
                </Typography>

                <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' }, 
                    gap: 2, 
                    justifyContent: 'center',
                    mb: 4
                }}>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            component={Link}
                            to="/profile"
                            variant="contained"
                            size="large"
                            sx={{
                                py: 2,
                                px: 4,
                                borderRadius: 2,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1
                            }}
                        >
                            <User size={20} />
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                View Profile
                            </Typography>
                        </Button>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            component={Link}
                            to="/shop"
                            variant="contained"
                            size="large"
                            sx={{
                                py: 2,
                                px: 4,
                                borderRadius: 2,
                                bgcolor: 'success.main',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                '&:hover': { bgcolor: 'success.dark' }
                            }}
                        >
                            <ShoppingCart size={20} />
                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                Browse Shop
                            </Typography>
                        </Button>
                    </motion.div>
                </Box>
            </motion.div>

            {/* Stats Grid */}
            <Grid container spacing={2} sx={{ mb: 4 }}>
                {Object.entries(stats).map(([key, value], index) => (
                    <Grid item xs={12} sm={6} lg={3} key={key}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card sx={{ p: 3, height: '100%' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                                    <Box sx={{
                                        width: 48,
                                        height: 48,
                                        bgcolor: 'primary.100',
                                        borderRadius: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {key === 'totalUsers' && <User sx={{ width: 24, height: 24, color: 'primary.main' }} />}
                                        {key === 'activeSessions' && <Activity sx={{ width: 24, height: 24, color: 'primary.main' }} />}
                                        {key === 'securityScore' && <Shield sx={{ width: 24, height: 24, color: 'primary.main' }} />}
                                        {key === 'performance' && <Zap sx={{ width: 24, height: 24, color: 'primary.main' }} />}
                                    </Box>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'grey.900' }}>
                                        {key === 'securityScore' || key === 'performance' ? `${value}%` : value.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" sx={{ color: 'grey.600', textTransform: 'capitalize' }}>
                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                </Typography>
                            </Card>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>

            {/* Feature Cards */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <Grid container spacing={3}>
                    <Grid item xs={12} lg={6}>
                        <Card sx={{ 
                            bgcolor: '#f0f9ff',
                            p: 4,
                            borderRadius: 3,
                            border: '1px solid #bfdbfe'
                        }}>
                            <Box sx={{
                                width: 64,
                                height: 64,
                                bgcolor: 'primary.main',
                                borderRadius: 2,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 3
                            }}>
                                <User sx={{ width: 32, height: 32, color: 'white' }} />
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'grey.900', mb: 2 }}>
                                Profile Micro-Frontend
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'grey.700', mb: 3 }}>
                                Explore enhanced profile page with analytics dashboard, activity timeline, 
                                and performance monitoring features.
                            </Typography>
                            <Button
                                component={Link}
                                to="/profile"
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    color: 'primary.main',
                                    fontWeight: 'bold',
                                    '&:hover': { color: 'primary.dark' }
                                }}
                            >
                                <Typography variant="body2">Explore Profile</Typography>
                                <ChevronDown size={16} style={{ transform: 'rotate(-90deg)' }} />
                            </Button>
                        </Card>
                    </Grid>

                    <Grid item xs={12} lg={6}>
                        <Card sx={{ 
                            bgcolor: '#f0fdf4',
                            p: 4,
                            borderRadius: 3,
                            border: '1px solid #bbf7d0'
                        }}>
                            <Box sx={{
                                width: 64,
                                height: 64,
                                bgcolor: 'success.main',
                                borderRadius: 2,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 3
                            }}>
                                <ShoppingCart sx={{ width: 32, height: 32, color: 'white' }} />
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'grey.900', mb: 2 }}>
                                Shop Micro-Frontend
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'grey.700', mb: 3 }}>
                                Browse enhanced shopping experience with advanced filtering, product comparison, 
                                and interactive features.
                            </Typography>
                            <Button
                                component={Link}
                                to="/shop"
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    color: 'success.main',
                                    fontWeight: 'bold',
                                    '&:hover': { color: 'success.dark' }
                                }}
                            >
                                <Typography variant="body2">Visit Shop</Typography>
                                <ChevronDown size={16} style={{ transform: 'rotate(-90deg)' }} />
                            </Button>
                        </Card>
                    </Grid>
                </Grid>
            </motion.div>
        </Container>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
};

const AppContent = () => {
    const location = useLocation();
    const isLoginPage = location.pathname === '/login';

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f9fafb' }}>
            {!isLoginPage && <Navigation />}
            <PerformanceMonitor />
            
            <main>
                <Suspense fallback={
                    <Box sx={{ 
                        minHeight: '100vh', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                    }}>
                        <Box sx={{ textAlign: 'center' }}>
                            <Box sx={{ 
                                width: 64, 
                                height: 64, 
                                border: '4px solid', 
                                borderColor: 'primary.main',
                                borderTop: '4px solid transparent', 
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite',
                                mx: 'auto',
                                mb: 2
                            }} />
                            <Typography variant="h6" sx={{ fontWeight: 500, color: '#374151' }}>
                                Loading Micro-Frontend...
                            </Typography>
                        </Box>
                    </Box>
                }>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route element={<ProtectedRoute />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/shop" element={<ShopPage />} />
                        </Route>
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </main>
        </Box>
    );
};

export default App;
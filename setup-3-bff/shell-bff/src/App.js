import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet, useLocation } from 'react-router-dom';

const ProfilePage = lazy(() => import('profile_app/ProfilePage'));
const ShopPage = lazy(() => import('shop_app/ShopPage'));

const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        const checkUser = async () => {
            try {
                // The frontend calls its own backend (the BFF)
                const response = await fetch('/api/user');
                setIsAuthenticated(response.ok);
            } catch (error) {
                setIsAuthenticated(false);
            }
        };
        checkUser();
    }, []);

    return isAuthenticated;
};

const ProtectedRoute = () => {
    const isAuth = useAuth();
    const location = useLocation();

    if (isAuth === null) {
        return <div>Loading session...</div>;
    }

    return isAuth ? <Outlet /> : <Navigate to="/login" state={{ from: location }} />;
};

const LoginPage = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            // The frontend calls its own backend (the BFF)
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            if (!response.ok) throw new Error('Login failed');
            window.location.href = '/'; // Redirect after login
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Login (BFF Method)</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit">Login</button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </form>
        </div>
    );
};

const App = () => {
    const isAuth = useAuth();

    const handleLogout = async () => {
        try {
             // The frontend calls its own backend (the BFF)
            await fetch('/api/logout', { method: 'POST' });
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            window.location.href = '/login';
        }
    };

    return (
        <BrowserRouter>
            <nav style={{ marginBottom: '1em', borderBottom: '1px solid #ccc', paddingBottom: '1em' }}>
                <Link to="/" style={{ marginRight: '1em' }}>Home</Link>
                <Link to="/profile" style={{ marginRight: '1em' }}>Profile</Link>
                <Link to="/shop" style={{ marginRight: '1em' }}>Shop</Link>
                {isAuth && <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>}
            </nav>
            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route element={<ProtectedRoute />}>
                        <Route path="/" element={<h2>Home Page - Welcome!</h2>} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/shop" element={<ShopPage />} />
                        <Route path="/api/data" element={<div>Some data</div>} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

export default App;

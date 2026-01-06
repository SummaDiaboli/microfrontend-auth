import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet, useLocation } from 'react-router-dom';

const ProfilePage = lazy(() => import('profile_app/ProfilePage'));
const ShopPage = lazy(() => import('shop_app/ShopPage'));

const useAuth = () => {
    // This is a simplified auth check. In a real app, you might decode the token
    // and check its expiration date.
    const token = localStorage.getItem('jwt');
    return !!token;
};

const ProtectedRoute = () => {
    const isAuth = useAuth();
    const location = useLocation();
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
            const response = await fetch('http://localhost:3003/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            if (!response.ok) throw new Error('Login failed');
            const data = await response.json();
            localStorage.setItem('jwt', data.token);
            window.location.href = '/'; // Redirect after login
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Login</h2>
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
    const handleLogout = () => {
        localStorage.removeItem('jwt');
        window.location.href = '/login';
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
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

export default App;

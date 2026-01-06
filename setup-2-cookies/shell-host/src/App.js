import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet, useLocation } from 'react-router-dom';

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
        return <div>Loading session...</div>;
    }

    // Once checked, either render the protected content or redirect to login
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
        }
    };

    return (
        <div>
            <h2>Login (Cookie Method)</h2>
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
            await fetch('http://localhost:3004/logout', { 
                method: 'POST',
                credentials: 'include' 
            });
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            // On logout, redirect to the login page
            window.location.href = '/login';
        }
    };

    return (
        <BrowserRouter>
            <nav style={{ marginBottom: '1em', borderBottom: '1px solid #ccc', paddingBottom: '1em' }}>
                <Link to="/" style={{ marginRight: '1em' }}>Home</Link>
                <Link to="/profile" style={{ marginRight: '1em' }}>Profile</Link>
                <Link to="/shop" style={{ marginRight: '1em' }}>Shop</Link>
                {/* Show logout button only after auth status is confirmed to be true */}
                {isAuth === true && <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>}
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

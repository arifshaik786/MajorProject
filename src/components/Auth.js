// Main Application Component
const { useState, useEffect } = React;
import { studentsData, coursesData, feesData, users } from './data/mockData.js';

// Navigation Component
function Navbar({ user, onLogout }) {
    return (
        <nav className="navbar">
            <div className="navbar-brand">🎓 CMIS</div>
            {user && (
                <div className="navbar-nav">
                    <a href="#dashboard">Dashboard</a>
                    <a href="#marks">Marks</a>
                    <a href="#courses">Courses</a>
                    <a href="#fees">Fees</a>
                    <div className="user-info">
                        <div className="user-avatar">{user.name.charAt(0)}</div>
                        <span className="username">{user.name}</span>
                        <button className="btn-logout" onClick={onLogout}>Logout</button>
                    </div>
                </div>
            )}
        </nav>
    );
}

// Login Component
function LoginPage({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');
    const [newUser, setNewUser] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: ''
    });

    const handleLogin = (e) => {
        e.preventDefault();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            setError('');
            onLogin(user);
        } else {
            setError('Invalid email or password');
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        if (newUser.password !== newUser.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (!newUser.email || !newUser.password || !newUser.name) {
            setError('Please fill all fields');
            return;
        }
        const userExists = users.find(u => u.email === newUser.email);
        if (userExists) {
            setError('User is already registered. Please login to the application.');
            return;
        }
        setError('');
        const newUserObj = {
            email: newUser.email,
            password: newUser.password,
            name: newUser.name,
            role: 'student'
        };
        onLogin(newUserObj);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                {isLogin ? (
                    <div>
                        <h2>College Management System</h2>
                        <h3 style={{ fontSize: '18px', textAlign: 'center', marginBottom: '20px', color: '#7f8c8d' }}>Student Login</h3>
                        {error && <div className="error-message-box">{error}</div>}
                        <form onSubmit={handleLogin}>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-submit">Login</button>
                            <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', fontSize: '12px' }}>
                                <p><strong>Demo Account:</strong></p>
                                <p>📧 student@college.edu</p>
                                <p>🔑 password123</p>
                            </div>
                        </form>
                        <div className="auth-toggle">
                            <p>New user? <a onClick={() => setIsLogin(false)}>Create Account</a></p>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h2>Create Account</h2>
                        {error && <div className="error-message-box">{error}</div>}
                        <form onSubmit={handleRegister}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={newUser.name}
                                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={newUser.email}
                                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    value={newUser.password}
                                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    value={newUser.confirmPassword}
                                    onChange={(e) => setNewUser({...newUser, confirmPassword: e.target.value})}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-submit">Create Account</button>
                        </form>
                        <div className="auth-toggle">
                            <p>Already have an account? <a onClick={() => setIsLogin(true)}>Login</a></p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Export components
window.LoginPage = LoginPage;
window.Navbar = Navbar;
window.React = React;

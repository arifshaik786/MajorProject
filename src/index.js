// Main Application Entry Point
const { useState, useEffect } = React;
const { createRoot } = ReactDOM;

function App() {
    const [user, setUser] = useState(null);
    const [currentPage, setCurrentPage] = useState('dashboard');

    // Handle hash-based routing
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.slice(1);
            if (hash && user) {
                setCurrentPage(hash);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, [user]);

    const handleLogin = (userData) => {
        setUser(userData);
        setCurrentPage('dashboard');
        window.location.hash = '';
    };

    const handleLogout = () => {
        setUser(null);
        setCurrentPage('login');
        window.location.hash = '';
    };

    const renderPage = () => {
        if (!user) {
            return React.createElement(window.LoginPage, { onLogin: handleLogin });
        }

        switch (currentPage) {
            case 'marks':
                return React.createElement(window.StudentMarks, { user });
            case 'courses':
                return React.createElement(window.CoursesPage, { user });
            case 'fees':
                return React.createElement(window.FeesPage, { user });
            default:
                return React.createElement(window.Dashboard, { user });
        }
    };

    return React.createElement(
        'div',
        null,
        React.createElement(window.Navbar, {
            user,
            onLogout: handleLogout
        }),
        user && React.createElement('div', { className: 'main-content' }, renderPage())
    );
}

// Load external scripts
const scripts = [
    'src/data/mockData.js',
    'src/components/Auth.js',
    'src/components/Dashboard.js',
    'src/components/Marks.js',
    'src/components/Courses.js',
    'src/components/Fees.js'
];

let loadedScripts = 0;

scripts.forEach(script => {
    const scriptTag = document.createElement('script');
    scriptTag.type = 'module';
    scriptTag.onload = () => {
        loadedScripts++;
        if (loadedScripts === scripts.length) {
            // All scripts loaded, render the app
            const root = createRoot(document.getElementById('root'));
            root.render(React.createElement(App));
        }
    };
    scriptTag.onerror = () => {
        // Fallback if modules don't load
        loadedScripts++;
        if (loadedScripts === scripts.length) {
            const root = createRoot(document.getElementById('root'));
            root.render(React.createElement(App));
        }
    };
    scriptTag.src = script;
    document.head.appendChild(scriptTag);
});

// Fallback rendering if scripts fail
setTimeout(() => {
    if (!document.getElementById('root').innerHTML) {
        const root = createRoot(document.getElementById('root'));
        root.render(React.createElement(App));
    }
}, 2000);

import { Link } from 'react-router-dom';
import { useTheme } from './ThemeProvider';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const role = localStorage.getItem('userRole');

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="navbar-brand" style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
                    <span style={{ color: 'var(--color-primary)' }}>Seako</span> Engineering
                </Link>
                <div className="navbar-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/order" className="nav-link">Request Pipe Service</Link>

                    {role === 'USER' && (
                        <Link to="/user/dashboard" className="nav-link">User Dashboard</Link>
                    )}

                    {!role && (
                        <Link to="/admin" className="nav-link">Admin Login</Link>
                    )}

                    {role === 'ADMIN' && (
                        <>
                            <Link to="/admin/dashboard" className="nav-link">Dashboard</Link>
                            <Link to="/admin/orders" className="nav-link">Orders</Link>
                            <Link to="/admin/projects" className="nav-link">Projects</Link>
                            <Link to="/admin/inventory" className="nav-link">Stock</Link>
                            <Link to="/admin/finance" className="nav-link">Finance</Link>
                        </>
                    )}

                    <button 
                        className="theme-toggle" 
                        onClick={toggleTheme} 
                        title="Toggle theme"
                        style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)' }}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>

                    {role && (
                        <a href="#" className="nav-link" onClick={(e) => {
                            e.preventDefault();
                            localStorage.removeItem('authToken');
                            localStorage.removeItem('userRole');
                            window.location.href = '/';
                        }}>Logout</a>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

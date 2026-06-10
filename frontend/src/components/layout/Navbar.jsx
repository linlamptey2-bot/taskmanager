import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../../features/auth/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>TaskManager</Link>
      <div>
        {user ? (
          <>
            <span style={styles.welcome}>Hello, {user.name}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 24px', background: '#2c3e50', color: '#fff' },
  brand: { color: '#fff', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 'bold' },
  welcome: { marginRight: '16px', fontSize: '0.9rem' },
  btn: { background: '#e74c3c', color: '#fff', border: 'none', padding: '8px 16px',
    borderRadius: '4px', cursor: 'pointer' },
  link: { color: '#fff', textDecoration: 'none', marginLeft: '16px' },
};

export default Navbar;

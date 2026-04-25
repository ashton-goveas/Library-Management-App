import React from 'react';

export default function Navbar({ page, setPage, handleLogout }) {

  const styles = {
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.9rem 1rem',
      background: 'transparent',
      borderRadius: '8px',
      width: '100%'
    },

    title: {
      margin: 0,
      color: '#004d40',
      fontSize: '1.45rem',
      fontWeight: 800,
      letterSpacing: '0.2px'
    },

    navItem: {
      background: 'transparent',   // ✅ always transparent
      border: 'none',
      padding: '0.45rem 0.8rem',
      borderRadius: '6px',
      cursor: 'pointer',
      color: '#00695c',
      fontWeight: '600'
    },

    logout: {
      background: '#006064',
      color: '#fff',
      border: 'none',
      padding: '0.45rem 0.9rem',
      borderRadius: '6px',
      cursor: 'pointer'
    }
    ,
    rightGroup: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      justifyContent: 'flex-end'
    }
  };

  return (
    <div className="dashboard-header" style={styles.header}>

      {/* TITLE */}
      <h2 style={styles.title}>Library Book Tracker</h2>

      {/* NAV + LOGOUT */}
      <div style={styles.rightGroup}>

        <nav className="nav">

          {/* HOME */}
          <button
            onClick={() => setPage('home')}
            style={styles.navItem}
          >
            Home
          </button>

          {/* ALLOT */}
          <button
            onClick={() => setPage('allot')}
            style={styles.navItem}
          >
            Allot Books
          </button>

          {/* BOOKS GIVEN */}
          <button
            onClick={() => setPage('given')}
            style={styles.navItem}
          >
            Books Given
          </button>

        </nav>

        {/* LOGOUT (UNCHANGED) */}
        <button
          className="btn btn-logout"
          onClick={handleLogout}
          style={styles.logout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}
import React from 'react';

export default function Auth({
  showSignup,
  setShowSignup,
  loginData,
  setLoginData,
  signupData,
  setSignupData,
  handleLogin,
  handleSignup
}) {
  return (
    <div className="login-bg">
      <div className="login-card">
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333', marginBottom: '1.5rem', textAlign: 'center' }}>Library Book Tracker</h2>
        {showSignup ? (
          <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column' }}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={signupData.email}
              onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
              required
              style={{ padding: '12px', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={signupData.password}
              onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
              required
              style={{ padding: '12px', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ padding: '12px 24px', fontSize: '16px', width: '100%', marginBottom: '1rem', boxSizing: 'border-box' }}
            >
              Sign Up
            </button>
            <button 
              type="button" 
              className="btn btn-cancel" 
              onClick={() => setShowSignup(false)}
              style={{ padding: '12px 24px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
            >
              Back to Login
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column' }}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
                style={{ padding: '12px', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
                style={{ padding: '12px', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }}
              />
              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ padding: '12px 24px', fontSize: '16px', width: '100%', marginBottom: '1rem', boxSizing: 'border-box' }}
              >
                Login
              </button>
            </form>
            <div className="home-section" style={{ textAlign: 'center' }}>
              <button 
                className="btn btn-edit" 
                style={{ padding: '12px 24px', fontSize: '16px', width: '100%', boxSizing: 'border-box' }} 
                onClick={() => setShowSignup(true)}
              >
                Create an account
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

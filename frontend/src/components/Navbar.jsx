import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import Login from '../pages/Login';
import Register from '../pages/Register';

const Navbar = () => {
  const { user, role, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const isAdmin = role === 'admin';

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const openLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
    setMobileOpen(false);
  };

  const openRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-blue-50 text-blue-700 font-semibold'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <>
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2 no-underline">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">CI</span>
              </div>
              <span className="text-lg font-bold text-slate-900 hidden sm:block">
                Campus Innovation Hub
              </span>
              <span className="text-lg font-bold text-slate-900 sm:hidden">CIH</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <Link to="/" className={linkClass('/')}>Home</Link>
              <Link to="/ideas" className={linkClass('/ideas')}>Explore Ideas</Link>

              {/* Student Navigation */}
              {isAuthenticated && !isAdmin && (
                <>
                  <Link to="/submit" className={linkClass('/submit')}>Submit Idea</Link>
                  <Link to="/my-ideas" className={linkClass('/my-ideas')}>My Ideas</Link>
                </>
              )}

              {/* Admin Navigation */}
              {isAuthenticated && isAdmin && (
                <>
                  <Link to="/ideas" className={linkClass('/manage')}>Manage Ideas</Link>
                  <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')}>
                    🛡️ Admin Dashboard
                  </Link>
                </>
              )}

              {/* User Session / Auth Controls */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      isAdmin ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="hidden lg:block">
                      <p className="text-sm font-medium text-slate-900 leading-tight">{user?.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{role}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="ml-2 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200">
                  <button
                    onClick={openLogin}
                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    onClick={openRegister}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile navigation menu */}
          {mobileOpen && (
            <div className="md:hidden pb-4 border-t border-slate-100 mt-2 pt-3 space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/')}`}>Home</Link>
              <Link to="/ideas" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/ideas')}`}>Explore Ideas</Link>

              {isAuthenticated && !isAdmin && (
                <>
                  <Link to="/submit" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/submit')}`}>Submit Idea</Link>
                  <Link to="/my-ideas" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/my-ideas')}`}>My Ideas</Link>
                </>
              )}
              {isAuthenticated && isAdmin && (
                <>
                  <Link to="/ideas" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/manage')}`}>Manage Ideas</Link>
                  <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)} className={`block ${linkClass('/admin/dashboard')}`}>Admin Dashboard</Link>
                </>
              )}

              {isAuthenticated ? (
                <div className="pt-3 mt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      isAdmin ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{role}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-3 mt-3 border-t border-slate-100 space-y-2 px-1">
                  <button onClick={openLogin} className="w-full px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer">Login</button>
                  <button onClick={openRegister} className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 cursor-pointer">Register</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Auth Modals */}
      {showLoginModal && (
        <AuthModal onClose={() => setShowLoginModal(false)}>
          <Login isModal closeModal={() => setShowLoginModal(false)} onSwitchToRegister={openRegister} />
        </AuthModal>
      )}
      {showRegisterModal && (
        <AuthModal onClose={() => setShowRegisterModal(false)}>
          <Register isModal closeModal={() => setShowRegisterModal(false)} onSwitchToLogin={openLogin} />
        </AuthModal>
      )}
    </>
  );
};

export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-al-ansari-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-al-ansari-secondary rounded-full flex items-center justify-center">
                <span className="text-al-ansari-primary font-bold text-sm">AA</span>
              </div>
              <span className="text-xl font-bold">Al Ansari Wallet</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/" className="hover:text-al-ansari-secondary transition-colors">
              Spin & Win
            </Link>
            <Link to="/rewards" className="hover:text-al-ansari-secondary transition-colors">
              Rewards
            </Link>
            <Link to="/wallet" className="hover:text-al-ansari-secondary transition-colors">
              Wallet
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm">Welcome, {user.username}!</span>
                <button
                  onClick={onLogout}
                  className="bg-al-ansari-accent hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="bg-al-ansari-secondary hover:bg-yellow-500 text-al-ansari-primary px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-al-ansari-accent hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
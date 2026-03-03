import React from 'react';
import { Search, Plus, AlertCircle, Zap, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useDarkMode } from '../context/DarkModeContext';

const Home = () => {
  const token = localStorage.getItem('token');
  const { isDark } = useDarkMode();

  const pageStyle = {
    background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)',
    color: isDark ? '#f9fafb' : '#111827',
  };

  const heroStyle = {
    background: isDark 
      ? 'linear-gradient(to bottom right, #1f2937, #111827, #1f2937)'
      : 'linear-gradient(to bottom right, #eff6ff, #dbeafe, #bfdbfe, #e0f2fe)',
  };

  const headingStyle = {
    color: isDark ? '#f9fafb' : '#111827',
  };

  const textStyle = {
    color: isDark ? '#d1d5db' : '#4b5563',
  };

  const ctaBtnStyle = {
    backgroundColor: '#2563eb',
    color: '#ffffff',
  };

  const secondaryBtnStyle = {
    borderColor: isDark ? '#3b82f6' : '#2563eb',
    color: isDark ? '#3b82f6' : '#2563eb',
    backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.05)',
  };

  const featureCardStyle = {
    background: isDark ? '#1f2937' : 'linear-gradient(to bottom right, #ffffff, #eff6ff, #dbeafe)',
    borderColor: isDark ? '#374151' : '#bfdbfe',
  };

  const authPromptStyle = {
    backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
    borderColor: isDark ? '#1e40af' : '#93c5fd',
  };

  const authPromptTextStyle = {
    color: isDark ? '#93c5fd' : '#1e40af',
  };

  const footerStyle = {
    backgroundColor: isDark ? '#000000' : '#111827',
  };

  const statsTextStyle = {
    color: isDark ? '#d1d5db' : '#9ca3af',
  };

  return (
    <div style={pageStyle} className="min-h-screen flex flex-col transition-colors duration-200">
      <Navbar />

      {/* Hero Section */}
      <div style={heroStyle} className="flex-1 flex items-center justify-center px-4 py-12 sm:py-20 transition-colors duration-200">
        <div className="max-w-4xl w-full text-center">
          {/* Icon */}
          <div className="flex justify-center mb-8 animate-bounce">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-2xl shadow-2xl">
              <Search className="text-white w-12 h-12" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 style={headingStyle} className="text-3xl sm:text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Find Your Campus <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">Items</span>
          </h1>

          {/* Subheading */}
          <p style={textStyle} className="text-base sm:text-lg md:text-xl mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
            Lost something on campus? Report and browse found items from your college community. Get connected with people who found your belongings.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to={token ? "/report-item" : "/register"}
              style={ctaBtnStyle}
              className="font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98] flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Plus size={20} />
              Report an Item
            </Link>
            <Link
              to="/browse"
              style={secondaryBtnStyle}
              className="font-bold py-4 px-8 rounded-xl transition-all w-full sm:w-auto border-2"
            >
              Browse Items
            </Link>
          </div>

          {/* Auth Prompt */}
          {!token && (
            <div style={authPromptStyle} className="mb-16 p-6 border rounded-xl shadow-md transition-colors duration-200">
              <div className="flex items-center justify-center mb-4">
                <AlertCircle className="mr-2" size={20} style={authPromptTextStyle} />
                <p style={textStyle} className="font-medium">
                  Sign up to report lost or found items
                </p>
              </div>
              <Link
                to="/register"
                style={authPromptTextStyle}
                className="font-bold hover:underline inline-flex items-center gap-1"
              >
                Create your account →
              </Link>
            </div>
          )}

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20">
            <div style={featureCardStyle} className="p-6 sm:p-8 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 border">
              <div className="text-5xl mb-4">🔍</div>
              <h3 style={headingStyle} className="font-bold text-lg mb-3">Search Easily</h3>
              <p style={textStyle} className="text-sm leading-relaxed">Browse and search for lost and found items across campus with powerful filters</p>
            </div>
            <div style={featureCardStyle} className="p-6 sm:p-8 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 border">
              <div className="text-5xl mb-4">📋</div>
              <h3 style={headingStyle} className="font-bold text-lg mb-3">Report Items</h3>
              <p style={textStyle} className="text-sm leading-relaxed">Post detailed information about items you found or lost on campus instantly</p>
            </div>
            <div style={featureCardStyle} className="p-6 sm:p-8 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 border">
              <div className="text-5xl mb-4">👥</div>
              <h3 style={headingStyle} className="font-bold text-lg mb-3">Community</h3>
              <p style={textStyle} className="text-sm leading-relaxed">Connect with students and recover your belongings through our network</p>
            </div>
          </div>

          {/* Stats Section */}
          <div style={{ borderTopColor: isDark ? '#374151' : '#e5e7eb' }} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 py-12 border-t">
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <p style={statsTextStyle} className="text-sm">Items Listed</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">2,500+</div>
              <p style={statsTextStyle} className="text-sm">Active Users</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">95%</div>
              <p style={statsTextStyle} className="text-sm">Recovery Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={footerStyle} className="text-white py-12 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">CampusClaim</h3>
              <p style={statsTextStyle} className="text-sm">Find and report lost items on your campus</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm" style={statsTextStyle}>
                <li><Link to="/browse" className="hover:text-white transition">Browse</Link></li>
                <li><Link to={token ? "/report-item" : "/register"} className="hover:text-white transition">Report</Link></li>
                {token && <li><Link to="/dashboard" className="hover:text-white transition">Dashboard</Link></li>}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex flex-col gap-3" style={statsTextStyle}>
                <a 
                  href="https://www.linkedin.com/in/pani-chendra-48b0442b6/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-blue-400 transition"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="fill-current"
                  >
                    <path d="M22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0h.003zM5.337 7.433a2.062 2.062 0 112.062-2.06 2.062 2.062 0 01-2.062 2.06zm1.777 13.019H3.56V9h3.554v11.452zM20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.477-.9 1.637-1.85 3.368-1.85 3.6 0 4.266 2.37 4.266 5.455v6.286z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a 
                  href="mailto:panichendra@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-white transition"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="fill-current"
                  >
                    <path d="M2.5 5h19A1.5 1.5 0 0123 6.5v11A1.5 1.5 0 0121.5 19h-19A1.5 1.5 0 011 17.5v-11A1.5 1.5 0 012.5 5zm0 2.2v10.3h19V7.2l-9.5 6.1a1 1 0 01-1 0L2.5 7.2zm.9-0.7l8.6 5.5 8.6-5.5H3.4z" />
                  </svg>
                  <span>panichendra@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
          <div style={{ ...statsTextStyle, borderTopColor: isDark ? '#333333' : '#1f2937' }} className="border-t pt-8 text-center text-sm">
            <p>© 2024 CampusClaim. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

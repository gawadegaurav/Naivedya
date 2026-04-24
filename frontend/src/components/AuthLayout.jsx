import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';

const AuthLayout = ({
  title,
  subtitle,
  icon: Icon,
  variant = 'primary',
  children
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="page-container relative">
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 p-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 transition-all"
        aria-label="Toggle Theme"
      >
        {isDark ? <MdOutlineLightMode size={24} /> : <MdOutlineDarkMode size={24} />}
      </button>

      <div className="w-full max-w-sm">
        {/* Header Section */}
        <div className="header-section">
          {Icon && (
            <div className={`header-icon ${variant === 'secondary' ? 'secondary' : ''}`}>
              <Icon className="w-6 h-6" />
            </div>
          )}
          <h1 className="header-title">
            {title}
          </h1>
          <p className="header-subtitle">
            {subtitle}
          </p>
        </div>

        {/* Form Card */}
        <div className="auth-card mb-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

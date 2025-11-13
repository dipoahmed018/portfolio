'use client';

import { useEffect, useState } from 'react';

const themes = [
  { id: 'neon-waters', name: '💜 Neon Waters', description: 'Cosmic purple & ethereal glow' },
  { id: 'sunset-waves', name: '🌅 Sunset Waves', description: 'Warm sunset horizon' },
];

export default function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState('neon-waters');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'neon-waters';
    setCurrentTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const changeTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('theme', themeId);
    setIsOpen(false);
  };

  const currentThemeData = themes.find(t => t.id === currentTheme) || themes[0];

  return (
    <div className="fixed top-6 right-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-xl font-medium transition-all duration-300"
        style={{
          background: 'var(--surface-elevated)',
          border: '2px solid var(--border)',
          color: 'var(--foreground)',
          boxShadow: isOpen ? '0 8px 24px rgba(167, 139, 250, 0.3)' : '0 4px 12px rgba(0, 0, 0, 0.3)',
        }}
      >
        {currentThemeData.name}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 rounded-2xl overflow-hidden"
          style={{
            background: 'var(--surface)',
            border: '2px solid var(--border)',
            minWidth: '280px',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div
            className="px-4 py-3 text-sm font-semibold"
            style={{
              background: 'var(--background-secondary)',
              color: 'var(--foreground)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            Choose Your Theme
          </div>
          
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => changeTheme(theme.id)}
              className="w-full px-4 py-3 text-left transition-all duration-200 border-b last:border-b-0"
              style={{
                background: currentTheme === theme.id ? 'var(--surface-elevated)' : 'transparent',
                borderColor: 'var(--border)',
                color: currentTheme === theme.id ? 'var(--accent-primary)' : 'var(--foreground)',
              }}
              onMouseEnter={(e) => {
                if (currentTheme !== theme.id) {
                  e.currentTarget.style.background = 'var(--surface-elevated)';
                }
              }}
              onMouseLeave={(e) => {
                if (currentTheme !== theme.id) {
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <div className="font-medium">{theme.name}</div>
              <div
                className="text-sm mt-0.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {theme.description}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 -z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';

const themes = [
  { id: 'neon-waters', name: '💜 Neon Waters', },
  { id: 'sunset-waves', name: '🌅 Sunset Waves', },
];

export default function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState('neon-waters');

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
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <Select value={currentTheme} onValueChange={changeTheme}>
        <SelectTrigger className="w-[240px] bg-surface-elevated border-border text-foreground shadow-lg">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-popover border-border">
          {themes.map((theme) => (
            <SelectItem key={theme.id} value={theme.id}>
              <div className="flex flex-col">
                <span className="font-medium">{theme.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

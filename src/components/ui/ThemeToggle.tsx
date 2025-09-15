import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import Button from './Button';

const ThemeToggle: React.FC = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return Sun;
      case 'dark':
        return Moon;
      case 'system':
        return Monitor;
      default:
        return Monitor;
    }
  };

  const getNextTheme = () => {
    switch (theme) {
      case 'light':
        return 'dark';
      case 'dark':
        return 'system';
      case 'system':
        return 'light';
      default:
        return 'light';
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'light':
        return '라이트 모드';
      case 'dark':
        return '다크 모드';
      case 'system':
        return '시스템 설정';
      default:
        return '시스템 설정';
    }
  };

  const Icon = getIcon();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(getNextTheme() as any)}
      icon={Icon}
      aria-label={`현재: ${getThemeLabel()}, 클릭하여 변경`}
      className="transition-all duration-200 hover:scale-105"
    >
      {/* 빈 children */}
    </Button>
  );
};

export default ThemeToggle;
'use client';

import { useTheme } from 'next-themes';

import { FaMoon, FaSun } from 'react-icons/fa';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  // flip what's rendered; landing back on the OS preference clears the override instead of pinning it
  const toggle = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next === systemTheme ? 'system' : next);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" onClick={toggle} className={className}>
          <FaSun className="animate-icon-in h-[1.2rem] w-[1.2rem] dark:hidden" />
          <FaMoon className="animate-icon-in hidden h-[1.2rem] w-[1.2rem] dark:block" />
          <span className="sr-only dark:hidden">Switch to dark theme</span>
          <span className="sr-only hidden dark:inline">Switch to light theme</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Theme</p>
      </TooltipContent>
    </Tooltip>
  );
}

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DeveloperCard from '../src/components/DeveloperCard';
import { getDeveloperConfig, resetDeveloperConfig, setDeveloperConfig } from '../src/constants/developer';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { defaultValue?: string }) => options?.defaultValue ?? key,
    i18n: { language: 'en', isInitialized: true },
  }),
  useSafeTranslation: () => ({
    t: (key: string, options?: { defaultValue?: string }) => options?.defaultValue ?? key,
    i18n: { language: 'en', isInitialized: true },
  }),
}));

describe('DeveloperCard.tsx', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetDeveloperConfig();
  });

  afterEach(() => {
    resetDeveloperConfig();
    vi.useRealTimers();
  });

  // ... existing tests ...

  it('uses correct PayPal SVG height h-7', () => {
    render(<DeveloperCard />);
    const paypalImg = screen.getByAltText('PayPal');
    expect(paypalImg).toHaveClass('h-7');
  });

  it('email button has correct height h-14', () => {
    render(<DeveloperCard />);
    const emailButton = screen.getByText('developer.contact_email').closest('a');
    expect(emailButton).toHaveClass('h-14');
    expect(emailButton).toHaveClass('w-full sm:w-64');
  });

  // ... rest of existing tests ...
});
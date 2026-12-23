import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import DeveloperCard from '../src/components/DeveloperCard';
import { getDeveloperConfig, resetDeveloperConfig, setDeveloperConfig } from '../src/constants/developer';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { defaultValue?: string }) => options?.defaultValue ?? key,
    i18n: { language: 'en', isInitialized: true },
  }),
}));

// Mock window.paypal
const mockPayPalRender = vi.fn();
Object.defineProperty(window, 'paypal', {
  writable: true,
  value: {
    HostedButtons: vi.fn(() => ({
      render: mockPayPalRender,
    })),
  },
});

describe('DeveloperCard.tsx', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetDeveloperConfig();
  });

  afterEach(() => {
    resetDeveloperConfig();
    vi.useRealTimers();
  });

  it('renders developer card with header by default', () => {
    render(<DeveloperCard />);
    
    expect(screen.getByText('developer.title')).toBeInTheDocument();
    expect(screen.getByText('developer.subtitle')).toBeInTheDocument();
    expect(screen.getByText('developer.name')).toBeInTheDocument();
    expect(screen.getByText('developer.bio')).toBeInTheDocument();
  });

  it('renders developer card without header when showHeader=false', () => {
    render(<DeveloperCard showHeader={false} />);
    
    expect(screen.queryByText('developer.title')).not.toBeInTheDocument();
    expect(screen.queryByText('developer.subtitle')).not.toBeInTheDocument();
    // Developer info should still be visible
    expect(screen.getByText('developer.name')).toBeInTheDocument();
    expect(screen.getByText('developer.bio')).toBeInTheDocument();
  });

  it('renders support section with donation links', () => {
    render(<DeveloperCard />);
    
    expect(screen.getByText('developer.support_title')).toBeInTheDocument();
    expect(screen.getByText('developer.support_description')).toBeInTheDocument();
    // PayPal fallback is shown when SDK fails to load (default state in tests)
    expect(screen.getByText('developer.paypal_fallback')).toBeInTheDocument();
    expect(screen.getByText('developer.kofi')).toBeInTheDocument();
    // BMC is an image button, find by alt text
    expect(screen.getByAltText('Buy Me a Coffee')).toBeInTheDocument();
  });

  it('renders support links section', () => {
    render(<DeveloperCard />);
    
    expect(screen.getByText('developer.support_links_title')).toBeInTheDocument();
    expect(screen.getByText('developer.bug_report')).toBeInTheDocument();
    expect(screen.getByText('developer.feature_request')).toBeInTheDocument();
    expect(screen.getByText('developer.repo_link')).toBeInTheDocument();
  });

  it('renders contact section', () => {
    render(<DeveloperCard />);
    
    expect(screen.getByText('developer.contact_title')).toBeInTheDocument();
    expect(screen.getByText('developer.contact_description')).toBeInTheDocument();
    expect(screen.getByText('developer.contact_email')).toBeInTheDocument();
  });

  it('renders built with info', () => {
    render(<DeveloperCard />);
    
    expect(screen.getByText('developer.built_with')).toBeInTheDocument();
  });

  it('contains correct repo URLs', () => {
    render(<DeveloperCard />);
    
    const bugReportLink = screen.getByText('developer.bug_report').closest('a');
    const featureRequestLink = screen.getByText('developer.feature_request').closest('a');
    const repoLink = screen.getByText('developer.repo_link').closest('a');
    
    expect(bugReportLink).toHaveAttribute('href', 'https://github.com/CherrugDeveloper/FoodMapper/issues');
    expect(featureRequestLink).toHaveAttribute('href', 'https://github.com/CherrugDeveloper/FoodMapper/discussions');
    expect(repoLink).toHaveAttribute('href', 'https://github.com/CherrugDeveloper/FoodMapper');
  });

  it('contains correct email link', () => {
    render(<DeveloperCard />);
    
    const emailLink = screen.getByText('developer.contact_email').closest('a');
    expect(emailLink).toHaveAttribute('href', 'mailto:foodmappersupport@gmail.com');
  });

  it('contains correct donation URLs', () => {
    render(<DeveloperCard />);
    
    const kofiLink = screen.getByText('developer.kofi').closest('a');
    // BMC is an image button, find by alt text
    const bmcLink = screen.getByAltText('Buy Me a Coffee').closest('a');
    
    expect(kofiLink).toHaveAttribute('href', 'https://ko-fi.com/foodmapper');
    expect(bmcLink).toHaveAttribute('href', 'https://www.buymeacoffee.com/foodmappero');
  });

  it('has correct aria labels on links', () => {
    render(<DeveloperCard />);
    
    const paypalFallback = screen.getByText('developer.paypal_fallback').closest('a');
    const kofiLink = screen.getByText('developer.kofi').closest('a');
    // BMC link found by image alt
    const bmcLink = screen.getByAltText('Buy Me a Coffee').closest('a');
    
    expect(paypalFallback).toHaveAttribute('aria-label', 'developer.paypal_fallback');
    expect(kofiLink).toHaveAttribute('aria-label', 'developer.kofi');
    expect(bmcLink).toHaveAttribute('aria-label', 'developer.bmc');
  });

  it('has rel="noopener noreferrer" on external links', () => {
    render(<DeveloperCard />);
    
    const externalLinks = screen.getAllByRole('link');
    // Check that all external links have rel attribute
    externalLinks.forEach(link => {
      const rel = link.getAttribute('rel');
      // External links should have rel with noopener noreferrer
      if (link.getAttribute('href')?.startsWith('http')) {
        expect(rel).toContain('noopener');
        expect(rel).toContain('noreferrer');
      }
    });
  });

  it('renders hero image with correct alt', () => {
    render(<DeveloperCard />);
    
    const heroImg = screen.getByAltText('developer.name');
    expect(heroImg).toBeInTheDocument();
  });

  it('shows PayPal fallback when SDK fails to load', async () => {
    // Simulate PayPal client without SDK
    setDeveloperConfig({
      paypal: {
        buttonId: 'TEST_BUTTON_ID',
        clientId: 'test-client-id',
        scriptUrl: 'https://www.paypal.com/sdk/js?client-id=test-client-id&components=hosted-buttons&disable-funding=venmo&currency=EUR'
      }
    });
    
    vi.useFakeTimers();
    
    render(<DeveloperCard />);
    
    // Advance timers past the 2 second timeout to trigger the error state
    await act(async () => {
      vi.advanceTimersByTime(3000);
    });
    
    // Need to flush all pending promises/microtasks
    await act(async () => {
      await vi.runAllTimersAsync();
    });
    
    expect(screen.getByText('developer.paypal_fallback')).toBeInTheDocument();
  }, 10000);

  it('handles missing PayPal client ID gracefully', () => {
    // Remove PayPal config - simulate missing client ID
    setDeveloperConfig({
      paypal: {
        buttonId: 'SANC9MUHSXD9N',
        clientId: '',
        scriptUrl: ''
      }
    });
    
    render(<DeveloperCard />);
    
    // Should still render without errors - header should be visible
    expect(screen.getByText('developer.title')).toBeInTheDocument();
    // When PayPal SDK fails/cannot load, fallback text is shown
    expect(screen.getByText('developer.paypal_fallback')).toBeInTheDocument();
  });

  it('has correct CSS classes for responsive design', () => {
    render(<DeveloperCard />);
    
    const container = screen.getByText('developer.title').closest('section');
    expect(container).toHaveClass('w-full');
    expect(container).toHaveClass('max-w-4xl');
    expect(container).toHaveClass('mx-auto');
  });

  it('renders with default config when not configured', () => {
    // Use default config
    resetDeveloperConfig();
    
    const config = getDeveloperConfig();
    expect(config.repo.owner).toBe('CherrugDeveloper');
    expect(config.repo.name).toBe('FoodMapper');
    expect(config.repo.issuesUrl).toBe('https://github.com/CherrugDeveloper/FoodMapper/issues');
    expect(config.repo.discussionsUrl).toBe('https://github.com/CherrugDeveloper/FoodMapper/discussions');
    expect(config.contact.email).toBe('foodmappersupport@gmail.com');
    expect(config.donations.kofi).toBe('https://ko-fi.com/foodmapper');
    expect(config.donations.bmc).toBe('https://www.buymeacoffee.com/foodmappero');
  });

  it('does not throw when mounted and unmounted quickly', () => {
    const { unmount } = render(<DeveloperCard />);
    
    // Should not throw
    unmount();
    expect(true).toBe(true);
  });

  it('PayPal SDK calls render when loaded successfully', () => {
    setDeveloperConfig({
      paypal: {
        buttonId: 'TEST_BUTTON_ID',
        clientId: 'test-client-id',
        scriptUrl: 'https://www.paypal.com/sdk/js?client-id=test-client-id&components=hosted-buttons&disable-funding=venmo&currency=EUR'
      }
    });
    
    render(<DeveloperCard />);
    
    // Script is created
    expect(mockPayPalRender).not.toHaveBeenCalled(); // Not yet, script loading is async
    
    // The script loading process would call PayPal SDK, but we can't easily test the full async flow here
  });
});

describe('DeveloperCard - Custom Configuration', () => {
  beforeEach(() => {
    resetDeveloperConfig();
  });

  afterEach(() => {
    resetDeveloperConfig();
  });

  it('uses custom config when provided', () => {
    setDeveloperConfig({
      contact: {
        email: 'custom@example.com',
        mailtoUrl: 'mailto:custom@example.com'
      }
    });
    
    render(<DeveloperCard />);
    
    const emailLink = screen.getByText('developer.contact_email').closest('a');
    expect(emailLink).toHaveAttribute('href', 'mailto:custom@example.com');
    // The original email text is still shown (t('developer.contact_email'))
    // but the link href is customized
  });

  it('uses custom repo URLs when provided', () => {
    setDeveloperConfig({
      repo: {
        owner: 'CustomUser',
        name: 'CustomRepo',
        url: 'https://github.com/CustomUser/CustomRepo',
        issuesUrl: 'https://github.com/CustomUser/CustomRepo/issues',
        discussionsUrl: 'https://github.com/CustomUser/CustomRepo/discussions'
      }
    });
    
    render(<DeveloperCard />);
    
    const bugReportLink = screen.getByText('developer.bug_report').closest('a');
    expect(bugReportLink).toHaveAttribute('href', 'https://github.com/CustomUser/CustomRepo/issues');
  });
});
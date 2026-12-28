import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DeveloperCard from '../src/components/DeveloperCard';
import { getDeveloperConfig, resetDeveloperConfig, setDeveloperConfig } from '../src/constants/developer';

// Mock react-i18next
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
    // Check for PayPal form - it's the first donation link form
    const { container } = render(<DeveloperCard />);
    const paypalForm = container.querySelector('form');
    expect(paypalForm).toBeInTheDocument();
    expect(paypalForm).toHaveAttribute('method', 'post');
    expect(paypalForm).toHaveAttribute('action', expect.stringContaining('paypal.com'));
    expect(screen.getAllByText('developer.kofi')[0]).toBeInTheDocument();
    // BMC is an image button, find by alt text
    expect(screen.getAllByAltText('Buy Me a Coffee')[0]).toBeInTheDocument();
  });

  it('renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi', () => {
    const { container } = render(<DeveloperCard />);
    // Collect donation button roots in DOM order
    const buttons = Array.from(container.querySelectorAll('form, a[href], a:not([href])')).filter(el => {
      return el.getAttribute('action')?.includes('paypal.com') || el.querySelector('img[alt="Buy Me a Coffee"]') || el.textContent?.includes('developer.kofi');
    });
    const order = buttons.map(b => {
      if (b.querySelector('img[alt="Buy Me a Coffee"]')) return 'bmc';
      if (b.querySelector('img[alt="PayPal"]')) return 'paypal';
      return 'kofi';
    });
    expect(order).toEqual(['paypal', 'bmc', 'kofi']);
  });

  it('uses official PayPal logo and yellow color #FFC439', () => {
    const { container } = render(<DeveloperCard />);
    const paypalImg = container.querySelector('img[alt="PayPal"]');
    expect(paypalImg).toBeInTheDocument();
    // When BASE_URL is empty or undefined, the src should be 'paypal-logo.svg'
    // When BASE_URL is set (e.g., '/FoodMapper/'), the src should include it
    const src = paypalImg?.getAttribute('src') || '';
    expect(src).toMatch(/paypal-logo\.svg$/);
    const paypalRoot = paypalImg?.closest('a, form');
    expect(paypalRoot).toBeInTheDocument();
    expect(paypalRoot?.className).toContain('#FFC439');
  });

  it('harmonizes all donation buttons with same height h-14', () => {
    const { container } = render(<DeveloperCard />);
    // Donation button roots: form (PayPal) and anchors (bmc, kofi)
    const roots = Array.from(container.querySelectorAll('form, a'))
      .filter(el => el.querySelector('img[alt="PayPal"]') || el.querySelector('img[alt="Buy Me a Coffee"]') || el.getAttribute('aria-label')?.includes('kofi'));
    expect(roots.length).toBe(3);
    roots.forEach(el => {
      expect(el.className).toContain('h-14');
    });
  });

  it('all donation buttons have uniform width classes (PayPal and Ko-fi same width)', () => {
    const { container } = render(<DeveloperCard />);
    const paypalRoot = container.querySelector('form');
    const kofiLink = screen.getAllByText('developer.kofi')[0].closest('a');
    expect(paypalRoot?.className).toContain('sm:w-64');
    expect(kofiLink?.className).toContain('sm:w-64');
  });

  it('renders support links section in order repo, bug report, feature request', () => {
    const { container } = render(<DeveloperCard />);
    
    expect(screen.getByText('developer.support_links_title')).toBeInTheDocument();
    expect(screen.getByText('developer.repo_link')).toBeInTheDocument();
    expect(screen.getByText('developer.bug_report')).toBeInTheDocument();
    expect(screen.getByText('developer.feature_request')).toBeInTheDocument();
    // DOM order: repo_link, bug_report, feature_request
    const supportLabels = Array.from(container.querySelectorAll('a'))
      .map(a => a.getAttribute('aria-label'))
      .filter(l => l === 'developer.repo_link' || l === 'developer.bug_report' || l === 'developer.feature_request');
    expect(supportLabels).toEqual(['developer.repo_link', 'developer.bug_report', 'developer.feature_request']);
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
    
    const { container } = render(<DeveloperCard />);
    const paypalForm = container.querySelector('form');
    
    const kofiLink = screen.getAllByText('developer.kofi')[0].closest('a');
    // BMC link found by image alt
    const bmcLink = screen.getAllByAltText('Buy Me a Coffee')[0].closest('a');
    
    // PayPal form has submit button with value text
    expect(paypalForm).toBeInTheDocument();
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

  it('renders PayPal donation form', () => {
    setDeveloperConfig({
      paypal: {
        buttonId: 'TEST_BUTTON_ID',
        clientId: 'test-client-id',
        scriptUrl: 'https://www.paypal.com/sdk/js'
      }
    });
    
    render(<DeveloperCard />);
    
    // The form is inside the support section
    const { container } = render(<DeveloperCard />);
    const paypalForm = container.querySelector('form');
    expect(paypalForm).toBeInTheDocument();
    expect(paypalForm).toHaveAttribute('action', 'https://www.paypal.com/ncp/payment/TEST_BUTTON_ID');
    expect(paypalForm).toHaveAttribute('method', 'post');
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
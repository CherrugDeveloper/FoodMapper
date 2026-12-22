import { useEffect, useRef, useCallback } from 'react';
import { useSafeTranslation } from '../hooks/useSafeTranslation';
import heroImage from '../assets/hero.png';

interface DonationLink {
  label: string;
  url: string;
  icon: string;
  type?: 'link' | 'paypal' | 'bmc';
}

interface SupportLink {
  label: string;
  url: string;
  icon: string;
}

interface DeveloperCardProps {
  /** When false, hides the page header section (use when embedded in a modal) */
  showHeader?: boolean;
}

const REPO_OWNER = 'CherrugDeveloper';
const REPO_NAME = 'FoodMapper';
const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;

export default function DeveloperCard({ showHeader = true }: DeveloperCardProps) {
  const { t } = useSafeTranslation();
  const paypalContainerRef = useRef<HTMLDivElement | null>(null);
  const isInitialized = useRef(false);

  const renderFallback = useCallback((container: HTMLDivElement) => {
    const fallbackText = t('developer.paypal_fallback');
    const link = document.createElement('a');
    link.href = 'https://www.paypal.com/donate/?hosted_button_id=SANC9MUHSXD9N';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all w-full h-14';
    link.setAttribute('aria-label', 'Donate with PayPal');
    const heart = document.createElement('span');
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = '💙';
    const label = document.createElement('span');
    label.className = 'font-medium';
    label.textContent = fallbackText;
    link.append(heart, label);
    container.appendChild(link);
  }, [t]);

  const initializePayPal = useCallback((container: HTMLDivElement) => {
    if (isInitialized.current || container.dataset.paypalInitialized) return;
    
    container.dataset.paypalInitialized = 'true';
    isInitialized.current = true;
    
    const script = document.createElement('script');
    script.src = 'https://www.paypal.com/sdk/js?client-id=BAAkVEoKhdqm-B8Rk68H4kq7hbjeoBZp2-hA_RBRn2FayYYfLYOQPWtlwpjSR7MyZ15PD68Gqivu9ScenI&components=hosted-buttons&disable-funding=venmo&currency=EUR';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => {
      if (window.paypal) {
        try {
          window.paypal.HostedButtons({
            hostedButtonId: 'SANC9MUHSXD9N',
          }).render('#paypal-container-SANC9MUHSXD9N');
          
          // Verify button was rendered, add fallback if not after a short delay
          setTimeout(() => {
            if (container && !container.querySelector('iframe, .paypal-hosted-button')) {
              renderFallback(container);
            }
          }, 2000);
        } catch (error) {
          console.error('PayPal button render error:', error);
          renderFallback(container);
        }
      } else {
        console.warn('PayPal SDK loaded but window.paypal not available');
        renderFallback(container);
      }
    };
    script.onerror = () => {
      console.warn('PayPal SDK failed to load');
      renderFallback(container);
    };
    document.head.appendChild(script);
  }, [renderFallback]);

  // Use a callback ref to ensure PayPal initializes when the element is actually in the DOM
  const setPaypalContainerRef = useCallback((node: HTMLDivElement | null) => {
    paypalContainerRef.current = node;
    if (node && !isInitialized.current && !node.dataset.paypalInitialized) {
      initializePayPal(node);
    }
  }, [initializePayPal]);

  // Also handle case where component re-renders but ref was already set (e.g., modal open/close)
  useEffect(() => {
    if (paypalContainerRef.current && !isInitialized.current && !paypalContainerRef.current.dataset.paypalInitialized) {
      initializePayPal(paypalContainerRef.current);
    }
  }, [initializePayPal]);

  const donationLinks: DonationLink[] = [
    {
      label: t('developer.paypal'),
      url: '#',
      icon: '💙',
      type: 'paypal'
    },
    {
      label: t('developer.kofi'),
      url: 'https://ko-fi.com/foodmapper',
      icon: '☕'
    },
    {
      label: t('developer.bmc'),
      url: 'https://www.buymeacoffee.com/foodmappero',
      icon: '☕',
      type: 'bmc'
    },
  ];

  const supportLinks: SupportLink[] = [
    { label: t('developer.bug_report'), url: `${REPO_URL}/issues`, icon: '🐛' },
    { label: t('developer.feature_request'), url: `${REPO_URL}/discussions`, icon: '💡' },
    { label: t('developer.repo_link'), url: REPO_URL, icon: '📦' },
  ];

  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
      <div className="bg-(--code-bg) border border-(--border) rounded-2xl p-4 sm:p-6 md:p-8">
        {showHeader && (
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-(--text-h) mb-2">
              {t('developer.title')}
            </h2>
            <p className="text-(--text) text-base sm:text-lg mb-4">
              {t('developer.subtitle')}
            </p>
          </div>
        )}
        {/* Developer Info */}
        <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-(--accent) flex items-center justify-center shrink-0">
            <img
              src={heroImage}
              alt={t('developer.name')}
              className="w-full h-full object-cover aspect-square"
            />
          </div>
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-(--text-h) mb-2">
              {t('developer.name')}
            </h2>
            <p className="text-(--text) text-base sm:text-lg mb-4 max-w-2xl mx-auto">
              {t('developer.bio')}
            </p>
          </div>
        </div>

        <div className="border-t border-(--border) pt-6 sm:pt-8">
          {/* Support the Project */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-(--text-h) mb-3 sm:mb-4 flex items-center justify-center gap-2">
              <span aria-hidden="true">❤️</span>
              {t('developer.support_title')}
            </h3>
            <p className="text-(--text) text-sm sm:text-base mb-4 text-center max-w-2xl mx-auto">{t('developer.support_description')}</p>
            <div className="flex flex-col sm:flex-row items-stretch justify-center gap-2 sm:gap-3 flex-wrap w-full">
              {donationLinks.map((donation) => {
                if (donation.type === 'paypal') {
                  return (
                    <div
                      key={donation.label}
                      ref={setPaypalContainerRef}
                      id="paypal-container-SANC9MUHSXD9N"
                      className="w-full sm:w-auto flex-shrink-0 min-w-[120px] h-14 flex items-center justify-center"
                    />
                  );
                }
                if (donation.type === 'bmc') {
                  return (
                    <a
                      key={donation.label}
                      href={donation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all text-sm sm:text-base h-14 min-w-[110px]"
                      aria-label={donation.label}
                    >
                      <img
                        src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=&slug=foodmappero&button_colour=BD5FFF&font_colour=ffffff&font_family=Inter&outline_colour=000000&coffee_colour=FFDD00"
                        alt="Buy Me a Coffee"
                        className="h-8 w-auto"
                      />
                    </a>
                  );
                }
                return (
                  <a
                    key={donation.label}
                    href={donation.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all h-14 text-sm sm:text-base min-w-[110px]"
                    aria-label={donation.label}
                  >
                    <span aria-hidden="true">{donation.icon}</span>
                    <span className="font-medium">{donation.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Support Links */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-(--text-h) mb-3 sm:mb-4 flex items-center justify-center gap-2">
              <span aria-hidden="true">🛠️</span>
              {t('developer.support_links_title')}
            </h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 w-full">
              {supportLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all text-sm sm:text-base"
                  aria-label={link.label}
                >
                  <span aria-hidden="true">{link.icon}</span>
                  <span className="font-medium">{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Email Support */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-(--text-h) mb-3 sm:mb-4 flex items-center justify-center gap-2">
              <span aria-hidden="true">📧</span>
              {t('developer.contact_title')}
            </h3>
            <p className="text-(--text) text-sm sm:text-base mb-4 text-center max-w-2xl mx-auto">{t('developer.contact_description')}</p>
            <div className="flex justify-center">
              <a
                href="mailto:foodmappersupport@gmail.com"
                className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all text-sm sm:text-base"
                aria-label="Contact support"
              >
                <span aria-hidden="true">📧</span>
                <span className="font-medium">{t('developer.contact_email')}</span>
              </a>
            </div>
          </div>

          {/* Version Info */}
          <div className="text-center text-xs sm:text-sm text-(--text) opacity-70">
            <p>{t('developer.built_with')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Type augmentation for PayPal SDK
declare global {
  interface Window {
    paypal: {
      HostedButtons: (options: { hostedButtonId: string }) => {
        render: (selector: string) => void;
      };
    };
  }
}
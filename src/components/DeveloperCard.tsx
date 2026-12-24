import { useSafeTranslation } from '../hooks/useSafeTranslation';
import heroImage from '../assets/hero.png';
import { getDeveloperConfig } from '../constants/developer';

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

/**
 * Componente per i link di donazione
 */
function DonationLinkItem({ donation }: { donation: DonationLink }) {
  if (donation.type === 'paypal') {
    const config = getDeveloperConfig();
    // Only render the form if we have a valid button ID configured
    if (!config?.paypal?.buttonId) {
      // Fallback to external link when PayPal is not configured
      return (
        <a
          key={donation.label}
          href="https://www.paypal.com/donate"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-(--bg) border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) hover:bg-(--accent)/5 transition-all h-14 text-sm sm:text-base min-w-[110px]"
          aria-label={donation.label}
        >
          <span aria-hidden="true">💙</span>
          <span className="font-medium">{donation.label}</span>
        </a>
      );
    }
    const actionUrl = `https://www.paypal.com/ncp/payment/${config.paypal.buttonId}`;

    return (
      <form
        action={actionUrl}
        method="post"
        target="_blank"
        className="w-full sm:w-auto shrink-0 min-w-[110px] flex flex-col items-center justify-center gap-1.5 rounded-lg bg-(--bg) border border-(--border) h-14"
      >
        <input
          type="submit"
          value={donation.label}
          className="w-full px-4 py-2 rounded-lg bg-amber-400 text-black font-bold text-sm cursor-pointer hover:brightness-95 transition-all"
        />
        <div className="flex items-center gap-1.5">
          <img
            src="https://www.paypalobjects.com/images/Debit_Credit_APM.svg"
            alt="cards"
            className="h-4 w-auto"
          />
          <div className="text-xs text-(--text-muted) whitespace-nowrap">
            with{' '}
            <img
              src="https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg"
              alt="paypal"
              className="h-4 w-auto inline-block align-middle"
            />
          </div>
        </div>
      </form>
    );
  }

  if (donation.type === 'bmc') {
    return (
      <a
        key={donation.label}
        href={donation.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-(--bg) border-0 text-(--text) hover:bg-(--accent)/5 transition-all text-sm sm:text-base h-14 min-w-[110px]"
        aria-label={donation.label}
      >
        <img
          src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=&slug=foodmappero&button_colour=BD5FFF&font_colour=ffffff&font_family=Inter&outline_colour=BD5FFF&coffee_colour=FFDD00"
          alt="Buy Me a Coffee"
          className="h-8 w-auto border-0"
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
}

/**
 * Componente per i link di supporto
 */
function SupportLinkItem({ link }: { link: SupportLink }) {
  return (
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
  );
}

// Links configurati una volta per evitare re-creazioni
const getDonationLinks = (t: (key: string) => string): DonationLink[] => {
  const config = getDeveloperConfig();
  return [
    {
      label: t('developer.paypal'),
      url: '#',
      icon: '💙',
      type: 'paypal' as const,
    },
    {
      label: t('developer.kofi'),
      url: config.donations.kofi,
      icon: '☕',
    },
    {
      label: t('developer.bmc'),
      url: config.donations.bmc,
      icon: '☕',
      type: 'bmc' as const,
    },
  ];
};

const getSupportLinks = (t: (key: string) => string): SupportLink[] => {
  const config = getDeveloperConfig();
  return [
    { label: t('developer.bug_report'), url: config.repo.issuesUrl, icon: '🐛' },
    { label: t('developer.feature_request'), url: config.repo.discussionsUrl, icon: '💡' },
    { label: t('developer.repo_link'), url: config.repo.url, icon: '📦' },
  ];
};

export default function DeveloperCard({ showHeader = true }: DeveloperCardProps) {
  const { t } = useSafeTranslation();
  const config = getDeveloperConfig();

  const donationLinks = getDonationLinks(t);
  const supportLinks = getSupportLinks(t);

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

        {/* Support the Project */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-(--text-h) mb-3 sm:mb-4 flex items-center justify-center gap-2">
            <span aria-hidden="true">❤️</span>
            {t('developer.support_title')}
          </h3>
          <p className="text-(--text) text-sm sm:text-base mb-4 text-center max-w-2xl mx-auto">
            {t('developer.support_description')}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-2 sm:gap-3 flex-wrap w-full">
            {donationLinks.map((donation) => (
              <DonationLinkItem key={donation.label} donation={donation} />
            ))}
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
              <SupportLinkItem key={link.label} link={link} />
            ))}
          </div>
        </div>

        {/* Email Support */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-(--text-h) mb-3 sm:mb-4 flex items-center justify-center gap-2">
            <span aria-hidden="true">📧</span>
            {t('developer.contact_title')}
          </h3>
          <p className="text-(--text) text-sm sm:text-base mb-4 text-center max-w-2xl mx-auto">
            {t('developer.contact_description')}
          </p>
          <div className="flex justify-center">
            <a
              href={config.contact.mailtoUrl}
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
    </section>
  );
}
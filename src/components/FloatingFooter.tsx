import {
  useState,
  useCallback,
  useEffect,
  useRef,
  lazy,
  Suspense,
} from "react";
import { useSafeTranslation } from "../hooks/useSafeTranslation";
import type { ReactNode } from "react";
import { useAppContext } from "../context/useAppContext";
import { navigateTo } from "../utils/navigation";

// Lazy load components that are also dynamically imported in App.tsx
const Changelog = lazy(() => import("./Changelog"));
const DeveloperCard = lazy(() => import("./DeveloperCard"));
const TutorialModal = lazy(() => import("./TutorialModal"));

interface FooterSubmenuItemProps {
  icon: string;
  label: string;
  onClick: () => void;
  badge?: boolean;
  testId?: string;
}

function FooterSubmenuItem({
  icon,
  label,
  onClick,
  badge,
  testId,
}: FooterSubmenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-between gap-1.5 px-4 py-3 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap w-full bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent) hover:text-white hover:border-(--accent)"
      data-testid={testId}
    >
      <div className="flex items-center gap-2">
        <span aria-hidden="true">{icon}</span>
        <span className="truncate max-w-30">{label}</span>
      </div>
      {badge && (
        <span
          className="w-4 h-4 bg-red-500 rounded-full animate-pulse flex-shrink-0"
          aria-label="Nuova versione disponibile"
        />
      )}
    </button>
  );
}

interface ModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
  onBack?: () => void;
  testId?: string;
  showHeader?: boolean;
}

function Modal({
  title,
  children,
  onClose,
  onBack,
  testId,
  showHeader = true,
}: ModalProps) {
  const t = useSafeTranslation().t;
  if (!children) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/30 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      data-testid={testId}
    >
      <div
        className="w-full max-w-3xl h-[95vh] flex flex-col bg-(--bg) border border-(--border) rounded-2xl shadow-2xl p-4 sm:p-6 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {showHeader && (
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
                  aria-label={t("common.back") || "Indietro"}
                >
                  ←
                </button>
              )}
              <h3 className="text-lg sm:text-xl font-bold text-(--text-h)">
                {title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-lg bg-(--code-bg) border border-(--border) text-(--text) hover:bg-(--accent)/10 transition-all cursor-pointer"
              aria-label={t("common.close") || "Chiudi"}
            >
              ✕
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto pr-2">{children}</div>
      </div>
    </div>
  );
}

export default function FloatingFooter() {
  const t = useSafeTranslation().t;
  const {
    hasNewChangelog,
    onMarkChangelogSeen,
  } = useAppContext();

  const [showMenu, setShowMenu] = useState(false);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const submenuRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        footerRef.current &&
        !footerRef.current.contains(event.target as Node) &&
        submenuRef.current &&
        !submenuRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChangelogClick = useCallback(() => {
    setShowMenu(false);
    setShowChangelog(true);
    onMarkChangelogSeen();
  }, [onMarkChangelogSeen]);

  const handleBack = useCallback(() => {
    setShowChangelog(false);
    setShowDeveloper(false);
    setShowTutorial(false);
  }, []);

  return (
    <>
      <div
        ref={footerRef}
        className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
        data-testid="floating-footer"
      >
        {/* Main FAB */}
        <button
          type="button"
          onClick={() => setShowMenu(!showMenu)}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-(--accent) text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-(--accent)"
          aria-label={showMenu ? t("common.close") || "Chiudi" : t("common.menu") || "Menu"}
          aria-expanded={showMenu}
          data-testid="fob-button"
        >
          {showMenu ? "✕" : "≡"}
        </button>

        {/* Submenu Panel */}
        {showMenu && (
          <div
            ref={submenuRef}
            className="fixed bottom-24 right-6 z-50 w-48 flex flex-col animate-slide-up rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <FooterSubmenuItem
              icon="📋"
              label={t("tab_changelog") || "Changelog"}
              onClick={handleChangelogClick}
              badge={hasNewChangelog}
              testId="fob-changelog-btn"
            />
            <FooterSubmenuItem
              icon="👨‍💻"
              label={t("tab_developer") || "Developer"}
              onClick={() => {
                setShowMenu(false);
                setShowDeveloper(true);
              }}
              testId="fob-developer-btn"
            />
            <FooterSubmenuItem
              icon="⚙️"
              label={t("settings_title") || "Impostazioni"}
              onClick={() => {
                setShowMenu(false);
                navigateTo('/settings');
              }}
              testId="fob-settings-btn"
            />
            <FooterSubmenuItem
              icon="📚"
              label={t("tab_tutorial") || "Tutorial"}
              onClick={() => {
                setShowMenu(false);
                setShowTutorial(true);
              }}
              testId="fob-tutorial-btn"
            />
          </div>
        )}

        {/* Modals */}
        {showChangelog && (
          <Modal
            title="📋 Changelog"
            onClose={() => setShowChangelog(false)}
            onBack={handleBack}
            testId="changelog-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <Changelog showHeader={false} />
            </Suspense>
          </Modal>
        )}

        {showDeveloper && (
          <Modal
            title="👨\u200d💻 Developer"
            onClose={() => setShowDeveloper(false)}
            onBack={handleBack}
            testId="developer-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <DeveloperCard showHeader={false} />
            </Suspense>
          </Modal>
        )}

        {showTutorial && (
          <Modal
            title="📚 Tutorial"
            onClose={() => setShowTutorial(false)}
            onBack={handleBack}
            testId="tutorial-modal"
          >
            <Suspense
              fallback={
                <div className="flex justify-center py-8 text-(--text)">
                  {t("loading") || "Caricamento..."}
                </div>
              }
            >
              <TutorialModal
                tutorialId="diet_plan"
                onClose={() => setShowTutorial(false)}
                onTabNavigate={(_tabId) => {
                  setShowTutorial(false);
                  // handle navigation logic if needed
                }}
              />
            </Suspense>
          </Modal>
        )}
      </div>
    </>
  );
}
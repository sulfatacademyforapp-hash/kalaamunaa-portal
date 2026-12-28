import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { ActiveView, Lang } from '../types';
import { KALAAMUNAA_LOGO } from '../data/seed';
import { Translations } from '../i18n/translations';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView, sectionId?: string) => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  cartCount: number;
  onOpenCart: () => void;
  t: Translations;
}

export function Navbar({
  activeView,
  onNavigate,
  lang,
  onLangChange,
  cartCount,
  onOpenCart,
  t,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (view: ActiveView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 ${
      isActive
        ? 'text-[#0F025F] underline underline-offset-8 decoration-2 decoration-[#B6862D]'
        : 'text-[#525370] hover:text-[#0F025F]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#E2E4F0]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8 min-w-0">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink cursor-pointer group"
        >
          <img
            src={KALAAMUNAA_LOGO}
            alt="Logo Kalaamunaa"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover bg-[#0F025F] shrink-0"
          />
          <span className="text-[15px] sm:text-lg font-bold tracking-tight text-[#0F025F] whitespace-nowrap truncate">
            Kalaamunaa
          </span>
        </button>

        {/* Zone 2: Primary navigation links (5 concise single-line links) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => handleLink('home', 'about')}
            className={navLinkClass(false)}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'sample-class')}
            className={navLinkClass(false)}
          >
            {t.nav.sampleClass}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'courses')}
            className={navLinkClass(false)}
          >
            {t.nav.courses}
          </button>
          <button
            type="button"
            onClick={() => handleLink('ecourse')}
            className={navLinkClass(activeView === 'ecourse')}
          >
            {t.nav.ecourse}
          </button>
          <button
            type="button"
            onClick={() => handleLink('mudarris')}
            className={navLinkClass(activeView === 'mudarris')}
          >
            {t.nav.mudarris}
          </button>
        </nav>

        {/* Zone 3: Language toggle + Cart + Mobile menu */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            className="flex items-center bg-[#F4F5FB] border border-[#E2E4F0] rounded-lg p-0.5 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onLangChange('id')}
              className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#0F025F] text-white'
                  : 'text-[#525370] hover:text-[#0F025F]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0F025F] text-white'
                  : 'text-[#525370] hover:text-[#0F025F]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white bg-[#0F025F] rounded-lg hover:bg-[#180878] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] sm:min-h-[38px]"
            aria-label={t.nav.cart}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-[#DFBD77] font-bold">({cartCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#E2E4F0] text-[#0F025F] hover:bg-[#F4F5FB] cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E4F0] bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleLink('home', 'about')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#111026] hover:bg-[#F4F5FB] rounded-lg"
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'sample-class')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#111026] hover:bg-[#F4F5FB] rounded-lg"
          >
            {t.nav.sampleClass}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'courses')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#111026] hover:bg-[#F4F5FB] rounded-lg"
          >
            {t.nav.courses}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'testimonials')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#111026] hover:bg-[#F4F5FB] rounded-lg"
          >
            {t.nav.testimonials}
          </button>
          <div className="pt-2 mt-2 border-t border-[#E2E4F0] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleLink('ecourse')}
              className={`px-3 py-2.5 text-sm font-semibold rounded-lg border text-center ${
                activeView === 'ecourse'
                  ? 'bg-[#0F025F] text-white border-[#0F025F]'
                  : 'bg-[#F4F5FB] text-[#0F025F] border-[#E2E4F0]'
              }`}
            >
              {t.nav.ecourse}
            </button>
            <button
              type="button"
              onClick={() => handleLink('mudarris')}
              className={`px-3 py-2.5 text-sm font-semibold rounded-lg border text-center ${
                activeView === 'mudarris'
                  ? 'bg-[#0F025F] text-white border-[#0F025F]'
                  : 'bg-[#F4F5FB] text-[#0F025F] border-[#E2E4F0]'
              }`}
            >
              {t.nav.mudarris}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

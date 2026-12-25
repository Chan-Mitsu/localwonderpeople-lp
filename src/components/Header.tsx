import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (targetId: string) => void;
}

const NAV_ITEMS = [
  { id: 'story', label: '振り返り' },
  { id: 'archive', label: 'アーカイブ' },
  { id: 'highlights', label: '見どころ' },
  { id: 'cast', label: '出演者' },
  { id: 'program', label: '番組紹介' },
] as const;

export function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (targetId: string) => {
    setMenuOpen(false);
    onNavigate(targetId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#222F4A]/80 bg-[#070B14]/92 backdrop-blur-md'
          : 'border-b border-[#222F4A]/40 bg-[#070B14]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display-jp shrink-0 whitespace-nowrap text-sm font-semibold tracking-wider text-[#F4F0E8] transition-colors hover:text-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A] sm:text-base"
        >
          ローカル・ワンダー・ピープル
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="メインナビゲーション" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="shrink-0 whitespace-nowrap border-b border-transparent pb-0.5 text-sm font-medium text-[#C6CDD8] transition-colors hover:border-[#C9A45C] hover:text-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('archive')}
            className="hidden shrink-0 whitespace-nowrap rounded-sm border border-[#C9A45C] bg-[#C9A45C]/12 px-4 py-2 text-xs font-medium tracking-wider text-[#E2C07A] transition-colors hover:bg-[#C9A45C] hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C07A] sm:inline-flex"
          >
            音声を聴く
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#F4F0E8] transition-colors hover:bg-[#111A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C07A] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="モバイルナビゲーション"
          className="border-t border-[#222F4A] bg-[#0B1220] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#222F4A]/60">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="block py-3 text-sm font-medium text-[#F4F0E8] transition-colors hover:text-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C07A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('archive')}
              className="flex w-full items-center justify-center rounded-sm bg-[#C9A45C] px-4 py-3 text-sm font-bold tracking-wider text-[#070B14] transition-colors hover:bg-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C07A]"
            >
              音声アーカイブを聴く
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

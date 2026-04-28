type NavigationProps = {
  home?: boolean;
};

export function Navigation({ home = false }: NavigationProps) {
  const homePrefix = home ? "" : "/";

  return (
    <>
      <nav id="mainNav">
        <a href="/" className="nav-logo">
          <img
            src="/images/vonGriesheim-shield.svg"
            alt="vonGriesheim"
            width={203}
            height={202}
            className="nav-logo-shield"
            loading="eager"
            decoding="async"
          />
          <span className="nav-logo-text">vonGriesheim</span>
        </a>

        <ul className="nav-links-desktop">
          <li>
            <a href={`${homePrefix}#collection`} data-i18n="nav_collection">
              Collection
            </a>
          </li>
          <li>
            <a href="/about" data-i18n="nav_about">
              About
            </a>
          </li>
          <li>
            <a href={`${homePrefix}#weddings`} data-i18n="nav_weddings">
              Weddings
            </a>
          </li>
          <li>
            <a href={`${homePrefix}#island`} data-i18n="nav_island">
              Korčula
            </a>
          </li>
          <li>
            <a href={`${homePrefix}#contact`} data-i18n="nav_contact">
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <div className="nav-lang-inline">
            <button className="lang-btn active" type="button">
              EN
            </button>
          </div>
          <button id="mobileMenuBtn" aria-label="Open menu" type="button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "#f0e8d8" }}>
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="16" x2="20" y2="16" />
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobileMenu" aria-hidden="true">
        <div className="mobile-menu-inner">
          <button id="mobileMenuClose" aria-label="Close menu" type="button">
            ×
          </button>
          <a href="/" className="mobile-logo">
            von<span>G</span>riesheim
          </a>
          <a href={`${homePrefix}#collection`}>Collection</a>
          <a href="/about">About</a>
          <a href={`${homePrefix}#weddings`}>Weddings</a>
          <a href={`${homePrefix}#island`}>Korčula</a>
          <a href={`${homePrefix}#contact`}>Contact</a>
        </div>
      </div>
    </>
  );
}


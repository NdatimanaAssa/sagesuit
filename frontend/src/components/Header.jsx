import React from 'react'

const navigation = [
  { label: 'Collections', href: '#collection' },
  { label: 'Products', href: '#collection' },
  { label: 'Men', href: '#men' },
  { label: 'Women', href: '#women' },
  { label: 'Our story', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.6" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

export default function Header({
  bagCount,
  menuOpen,
  onMenuToggle,
  onSearchToggle,
  onBagOpen,
  onNavigate,
  searchOpen,
  searchQuery,
  onSearchChange,
}) {
  return (
    <>
      <div className="announcement">
        <span>Rwanda</span>
        <span className="announcement-divider" aria-hidden="true">·</span>
        <span>Contemporary tailoring</span>
      </div>
      <header className="site-header">
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          <span className={menuOpen ? 'menu-lines is-open' : 'menu-lines'} />
        </button>
        <a className="wordmark" href="#home" onClick={onNavigate} aria-label="SAGE SUIT home">
          <span>SAGE SUIT</span>
          <small>RWANDA</small>
        </a>
        <nav className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.label} onClick={onNavigate}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            onClick={onSearchToggle}
          >
            <SearchIcon />
          </button>
          <button className="icon-button bag-button" type="button" onClick={onBagOpen} aria-label={`Shopping bag, ${bagCount} items`}>
            <BagIcon />
            <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>
      {searchOpen && (
        <form className="search-panel" role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="visually-hidden" htmlFor="site-search">Search the collection</label>
          <SearchIcon />
          <input
            autoFocus
            id="site-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search the collection"
          />
          {searchQuery && (
            <button type="button" className="text-button" onClick={() => onSearchChange('')}>
              Clear
            </button>
          )}
        </form>
      )}
    </>
  )
}

import React, { useEffect, useRef, useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import {
  Library,
  Code,
  BookOpen,
  PenLine,
  User,
  Bot,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  List,
  Sun,
  Moon
} from 'lucide-react';

// Line icons per category; anything unknown falls back to the category's own icon
const CATEGORY_ICONS = {
  all: Library,
  coding: Code,
  research: BookOpen,
  design: PenLine,
  personal: User,
  agent: Bot
};

const ROW_STRIDE = 46; // 42px row + 4px gap, used to slide the active pill

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const MOD = isMac ? '⌘' : 'Ctrl+';

// Wraps a control in a right-side tooltip only while the sidebar is collapsed
const RailTip = ({ show, title, children }) =>
  show ? (
    <Tooltip title={title} placement="right" arrow>
      {children}
    </Tooltip>
  ) : (
    children
  );

const Sidebar = ({
  categories,
  categoryCounts,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  collapsed,
  setCollapsed,
  viewMode,
  setViewMode,
  theme,
  setTheme
}) => {
  const searchRef = useRef(null);
  const [libraryOpen, setLibraryOpen] = useState(true);
  const totalPrompts = Object.values(categoryCounts).reduce((sum, n) => sum + n, 0);
  const activeIndex = Math.max(0, categories.findIndex((c) => c.id === selectedCategory));

  // ⌘K / Ctrl+K focuses search; ⌘B / Ctrl+B collapses or expands the sidebar
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      const key = e.key.toLowerCase();
      if (key === 'k') {
        e.preventDefault();
        setCollapsed(false);
        requestAnimationFrame(() => searchRef.current?.focus());
      } else if (key === 'b') {
        e.preventDefault();
        setCollapsed((c) => !c);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setCollapsed]);

  const focusSearch = () => {
    setCollapsed(false);
    requestAnimationFrame(() => searchRef.current?.focus());
  };

  // Brand click returns to the landing view: all prompts, no search, top of page
  const goHome = (e) => {
    e.preventDefault();
    setSelectedCategory('all');
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLabel = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  const isLight = theme === 'light';
  const themeLabel = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Sidebar">
      {/* Header: brand and collapse */}
      <div className="sb-header">
        <a href="/" onClick={goHome} className="sb-brand" aria-label="Prompt Shelf home">
          <span className="sb-brand-mark" aria-hidden="true">
            <Library size={18} strokeWidth={2} />
          </span>
          <span className="sb-label sb-brand-text">
            <span className="sb-brand-name">Prompt Shelf</span>
            <span className="sb-brand-sub">Your prompt library</span>
          </span>
        </a>
        <Tooltip title={`${toggleLabel} (${MOD}B)`} placement="right" arrow>
          <button type="button" className="sb-icon-btn" onClick={() => setCollapsed(!collapsed)} aria-label={toggleLabel}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </Tooltip>
      </div>

      {/* Search */}
      <div className="sb-search-wrap">
        {collapsed ? (
          <RailTip show title={`Search (${MOD}K)`}>
            <button type="button" className="sb-search sb-search--trigger" onClick={focusSearch} aria-label="Search prompts">
              <Search size={16} />
            </button>
          </RailTip>
        ) : (
          <div className="sb-search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search prompts…"
              aria-label="Search prompts"
            />
            {searchTerm ? (
              <button type="button" className="sb-search-clear" onClick={() => setSearchTerm('')} aria-label="Clear search">
                <X size={14} />
              </button>
            ) : (
              <kbd className="sb-kbd">{MOD}K</kbd>
            )}
          </div>
        )}
      </div>

      <div className="sb-content">
        {/* Library group */}
        <section className="sb-group">
          <button
            type="button"
            className="sb-group-label sb-group-label--toggle"
            onClick={() => setLibraryOpen(!libraryOpen)}
            aria-expanded={libraryOpen}
            aria-controls="sb-library"
          >
            <span>Library</span>
            <ChevronDown size={14} className={`sb-chevron ${libraryOpen ? '' : 'is-closed'}`} aria-hidden="true" />
          </button>
          <div className="sb-group-divider" aria-hidden="true" />

          {(libraryOpen || collapsed) && (
            <nav id="sb-library" aria-label="Categories" className="sb-nav">
              <div
                className="sb-pill"
                aria-hidden="true"
                style={{ transform: `translateY(${activeIndex * ROW_STRIDE}px)` }}
              />
              <ul>
                {categories.map((category) => {
                  const active = selectedCategory === category.id;
                  const count = category.id === 'all' ? totalPrompts : categoryCounts[category.id] || 0;
                  const Icon = CATEGORY_ICONS[category.id];

                  return (
                    <li key={category.id}>
                      <RailTip show={collapsed} title={`${category.name} · ${count}`}>
                        <button
                          type="button"
                          className={`sb-item ${active ? 'is-active' : ''}`}
                          onClick={() => setSelectedCategory(category.id)}
                          aria-current={active ? 'page' : undefined}
                          aria-label={collapsed ? `${category.name}, ${count} prompts` : undefined}
                        >
                          <span className="sb-item-icon" aria-hidden="true">
                            {Icon ? <Icon size={18} /> : category.icon}
                          </span>
                          <span className="sb-label sb-item-name">{category.name}</span>
                          <span className="sb-label sb-badge">{count}</span>
                        </button>
                      </RailTip>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </section>

        {/* View group */}
        <section className="sb-group">
          <div className="sb-group-label" id="sb-view-label">View</div>
          <div className="sb-group-divider" aria-hidden="true" />
          <div className="sb-segmented" role="group" aria-labelledby="sb-view-label">
            {[
              { id: 'grid', label: 'Grid', Icon: LayoutGrid },
              { id: 'list', label: 'List', Icon: List }
            ].map(({ id, label, Icon }) => (
              <RailTip key={id} show={collapsed} title={`${label} view`}>
                <button
                  type="button"
                  className={`sb-seg ${viewMode === id ? 'is-on' : ''}`}
                  onClick={() => setViewMode(id)}
                  aria-pressed={viewMode === id}
                  aria-label={`${label} view`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span className="sb-label">{label}</span>
                </button>
              </RailTip>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="sb-footer">
        <RailTip show={collapsed} title={themeLabel}>
          <button
            type="button"
            className="sb-item sb-item--plain"
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            aria-label={themeLabel}
          >
            <span className="sb-item-icon" aria-hidden="true">
              {isLight ? <Sun size={18} /> : <Moon size={18} />}
            </span>
            <span className="sb-label sb-item-name">{isLight ? 'Light theme' : 'Dark theme'}</span>
          </button>
        </RailTip>
        <div className="sb-label sb-meta">
          <span>Version 0.0.1</span>
          <span>{MOD}B to collapse</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

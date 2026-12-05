import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';
import PromptGrid from './PromptGrid';
import PromptList from './PromptList';

const MainLayout = ({
  categories,
  categoryCounts,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  viewMode,
  setViewMode,
  theme,
  setTheme,
  prompts
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="main-layout">
      {!sidebarCollapsed && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setSidebarCollapsed(true)}
          aria-hidden="true"
        />
      )}
      <Sidebar
        categories={categories}
        categoryCounts={categoryCounts}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <main className="main-content">
        <div className="content-header">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button 
              className="mobile-toggle"
              onClick={() => setSidebarCollapsed(false)}
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>
            <h1 className="content-title">
              <svg className="title-sparks title-sparks--left" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M30 6 L36 22" />
                <path d="M10 18 L26 30" />
                <path d="M4 42 L22 41" />
                <path d="M44 10 L40 20" />
              </svg>
              <span className="title-ink">A marketplace of</span>{' '}
              <span className="title-accent">interesting ideas</span>
              <svg className="title-sparks title-sparks--right" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M16 6 L22 26" />
                <path d="M46 8 L34 28" />
                <path d="M38 40 L56 39" />
                <path d="M30 50 L42 58" />
              </svg>
            </h1>
          </div>
          <div className="content-header-actions">
            <div className="prompt-count">{prompts.length} prompts</div>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <span className="theme-toggle-icon" aria-hidden="true">
                {theme === 'light' ? '☀️' : '🌙'}
              </span>
            </button>
          </div>
        </div>

        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List View
          </button>
        </div>

        {prompts.length > 0 ? (
          viewMode === 'grid' ? (
            <PromptGrid prompts={prompts} />
          ) : (
            <PromptList prompts={prompts} />
          )
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h2 className="empty-state-title">No prompts found</h2>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MainLayout;

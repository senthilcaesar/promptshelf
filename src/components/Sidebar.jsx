import React, { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import { Search, X, ChevronLeft, ChevronRight, Library } from 'lucide-react';

const font = 'var(--ps-font-display)';
const accent = 'var(--ps-accent-primary)';
const accentSoft = 'color-mix(in srgb, var(--ps-accent-primary) 12%, transparent)';
const accentRing = 'color-mix(in srgb, var(--ps-accent-primary) 28%, transparent)';

const Sidebar = ({
  categories,
  categoryCounts,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  collapsed,
  setCollapsed
}) => {
  const searchRef = useRef(null);
  const totalPrompts = Object.values(categoryCounts).reduce((sum, n) => sum + n, 0);

  // ⌘K / Ctrl+K focuses search, expanding the sidebar first if needed
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCollapsed(false);
        requestAnimationFrame(() => searchRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setCollapsed]);

  // Brand click returns to the landing view: all prompts, no search, top of page
  const goHome = (e) => {
    e.preventDefault();
    setSelectedCategory('all');
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const expandAndSearch = () => {
    setCollapsed(false);
    requestAnimationFrame(() => searchRef.current?.focus());
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          flexDirection: collapsed ? 'column' : 'row',
          gap: 1.5,
          mb: 3
        }}
      >
        <Box
          component="a"
          href="/"
          onClick={goHome}
          aria-label="Prompt Shelf home"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            minWidth: 0,
            textDecoration: 'none',
            color: 'inherit',
            borderRadius: '12px',
            cursor: 'pointer',
            outline: 'none',
            '&:hover .brand-title': { color: accent },
            '&:focus-visible': { boxShadow: `0 0 0 3px ${accentRing}` }
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              flexShrink: 0,
              borderRadius: '11px',
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              background: 'linear-gradient(140deg, #e89272 0%, var(--ps-accent-primary) 55%, #b85c3f 100%)',
              boxShadow: '0 6px 14px -6px rgba(217,119,87,0.7), inset 0 1px 0 rgba(255,255,255,0.25)'
            }}
          >
            <Library size={19} strokeWidth={2} />
          </Box>
          {!collapsed && (
            <Box sx={{ minWidth: 0 }}>
              <Typography
                className="brand-title"
                sx={{
                  fontFamily: font,
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  lineHeight: 1.2,
                  color: 'var(--ps-text-primary)',
                  transition: 'color 150ms ease'
                }}
              >
                Prompt Shelf
              </Typography>
              <Typography
                sx={{ fontFamily: font, fontSize: '0.72rem', color: 'var(--ps-text-tertiary)', letterSpacing: '0.02em' }}
              >
                Your prompt library
              </Typography>
            </Box>
          )}
        </Box>

        <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="right" arrow>
          <IconButton
            size="small"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            sx={{
              color: 'var(--ps-text-tertiary)',
              borderRadius: '9px',
              '&:hover': { color: 'var(--ps-text-primary)', backgroundColor: 'var(--ps-surface-muted)' }
            }}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Search */}
      {collapsed ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Tooltip title="Search (⌘K)" placement="right" arrow>
            <IconButton
              onClick={expandAndSearch}
              aria-label="Search prompts"
              sx={{
                color: 'var(--ps-text-secondary)',
                borderRadius: '11px',
                border: '1px solid var(--ps-border)',
                backgroundColor: 'var(--ps-surface-muted)',
                '&:hover': { color: accent, borderColor: accent, backgroundColor: accentSoft }
              }}
            >
              <Search size={17} />
            </IconButton>
          </Tooltip>
        </Box>
      ) : (
        <InputBase
          inputRef={searchRef}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search prompts…"
          inputProps={{ 'aria-label': 'Search prompts' }}
          startAdornment={
            <Box sx={{ display: 'flex', color: 'var(--ps-text-tertiary)', mr: 1 }}>
              <Search size={16} />
            </Box>
          }
          endAdornment={
            searchTerm ? (
              <IconButton
                size="small"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                sx={{ color: 'var(--ps-text-tertiary)', p: 0.5, '&:hover': { color: 'var(--ps-text-primary)' } }}
              >
                <X size={14} />
              </IconButton>
            ) : (
              <Box
                component="kbd"
                sx={{
                  fontFamily: font,
                  fontSize: '0.68rem',
                  color: 'var(--ps-text-tertiary)',
                  border: '1px solid var(--ps-border)',
                  borderRadius: '6px',
                  px: 0.75,
                  py: 0.1,
                  backgroundColor: 'var(--ps-surface)',
                  whiteSpace: 'nowrap'
                }}
              >
                ⌘K
              </Box>
            )
          }
          sx={{
            width: '100%',
            mb: 3,
            px: 1.5,
            py: 0.75,
            fontFamily: font,
            fontSize: '0.88rem',
            color: 'var(--ps-text-primary)',
            borderRadius: '12px',
            border: '1px solid var(--ps-border)',
            backgroundColor: 'var(--ps-surface-muted)',
            transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
            '& input::placeholder': { color: 'var(--ps-text-tertiary)', opacity: 1 },
            '&:hover': { borderColor: 'color-mix(in srgb, var(--ps-accent-primary) 40%, var(--ps-border))' },
            '&.Mui-focused': {
              borderColor: accent,
              backgroundColor: 'var(--ps-surface)',
              boxShadow: `0 0 0 4px ${accentRing}`
            }
          }}
        />
      )}

      {/* Categories */}
      {!collapsed && (
        <Typography
          sx={{
            fontFamily: font,
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ps-text-tertiary)',
            px: 1.25,
            mb: 1
          }}
        >
          Library
        </Typography>
      )}

      <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {categories.map((category) => {
          const active = selectedCategory === category.id;
          const count = category.id === 'all' ? totalPrompts : categoryCounts[category.id] || 0;

          const button = (
            <ListItemButton
              selected={active}
              onClick={() => setSelectedCategory(category.id)}
              aria-label={collapsed ? category.name : undefined}
              sx={{
                position: 'relative',
                borderRadius: '11px',
                px: collapsed ? 0 : 1.25,
                py: 0.85,
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: 1.25,
                color: 'var(--ps-text-secondary)',
                transition: 'background-color 150ms ease, color 150ms ease',
                '&:hover': { backgroundColor: 'var(--ps-surface-muted)', color: 'var(--ps-text-primary)' },
                '&.Mui-selected, &.Mui-selected:hover': {
                  backgroundColor: accentSoft,
                  color: 'var(--ps-text-primary)'
                },
                '&.Mui-focusVisible': { boxShadow: `0 0 0 3px ${accentRing}` }
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.95rem',
                  borderRadius: '9px',
                  backgroundColor: active ? 'var(--ps-surface)' : 'transparent',
                  boxShadow: active ? 'var(--ps-shadow-sm)' : 'none',
                  color: active ? accent : 'inherit',
                  transition: 'background-color 150ms ease, box-shadow 150ms ease'
                }}
              >
                {category.icon}
              </Box>

              {!collapsed && (
                <>
                  <Typography
                    noWrap
                    sx={{ flex: 1, fontFamily: font, fontSize: '0.9rem', fontWeight: active ? 600 : 500 }}
                  >
                    {category.name}
                  </Typography>
                  <Box
                    component="span"
                    sx={{
                      minWidth: 26,
                      textAlign: 'center',
                      fontFamily: font,
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      px: 0.9,
                      py: 0.15,
                      borderRadius: '999px',
                      color: active ? accent : 'var(--ps-text-tertiary)',
                      backgroundColor: active
                        ? 'color-mix(in srgb, var(--ps-accent-primary) 18%, var(--ps-surface))'
                        : 'var(--ps-surface-muted)',
                      border: '1px solid',
                      borderColor: active
                        ? 'color-mix(in srgb, var(--ps-accent-primary) 30%, transparent)'
                        : 'var(--ps-border)'
                    }}
                  >
                    {count}
                  </Box>
                </>
              )}
            </ListItemButton>
          );

          return collapsed ? (
            <Tooltip key={category.id} title={`${category.name} · ${count}`} placement="right" arrow>
              {button}
            </Tooltip>
          ) : (
            <React.Fragment key={category.id}>{button}</React.Fragment>
          );
        })}
      </List>

      {/* Footer */}
      {!collapsed && (
        <Box sx={{ mt: 'auto', pt: 3 }}>
          <Divider sx={{ borderColor: 'var(--ps-border)', mb: 2 }} />
          <Box
            sx={{
              p: 1.75,
              borderRadius: '14px',
              border: '1px solid var(--ps-border)',
              background:
                'linear-gradient(150deg, color-mix(in srgb, var(--ps-accent-primary) 10%, var(--ps-surface)) 0%, var(--ps-surface) 70%)'
            }}
          >
            <Typography sx={{ fontFamily: font, fontSize: '0.85rem', fontWeight: 500, color: 'var(--ps-text-secondary)' }}>
              Version 0.0.1
            </Typography>
          </Box>
        </Box>
      )}
    </aside>
  );
};

export default Sidebar;

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, Plus, Share2, Check, Minus, GitCompare
} from 'lucide-react';
import Fuse from 'fuse.js';
import { LanguageProvider, useLanguage } from '@/hooks/useLanguage';
import { ComparisonProvider, useComparison } from '@/hooks/useComparison';
import colorsData from '@/data/colors.json';
import type { ColorEntry, FilterState } from '@/types';
import {
  TONE_COLORS, FAMILY_HEADER_COLORS, TONE_GRADIENTS,
  TONE_TAGS, FAMILY_TAGS, TONE_MODIFIERS
} from '@/types';
import { FAMILY_NAMES } from '@/data/translations';
import './App.css';

const ALL_COLORS = colorsData.colors as ColorEntry[];

const FAMILIES = Array.from(new Set(ALL_COLORS.map(c => c.family)));

/* ─── Filter Hook ─── */
function useFilters() {
  const [filters, setFilters] = useState<FilterState>({
    levelMin: 1,
    levelMax: 10,
    tones: [],
    families: [],
    searchQuery: '',
  });

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ levelMin: 1, levelMax: 10, tones: [], families: [], searchQuery: '' });
  }, []);

  const filteredColors = useMemo(() => {
    let result = [...ALL_COLORS];

    result = result.filter(c => c.level >= filters.levelMin && c.level <= filters.levelMax);

    if (filters.tones.length > 0) {
      result = result.filter(c => filters.tones.includes(c.tone));
    }

    if (filters.families.length > 0) {
      result = result.filter(c => filters.families.includes(c.family));
    }

    if (filters.searchQuery.trim()) {
      const fuse = new Fuse(result, {
        keys: ['code', 'names.en', 'names.ar', 'names.it', 'names.ru', 'tone', 'family'],
        threshold: 0.3,
      });
      result = fuse.search(filters.searchQuery).map(r => r.item);
    }

    return result;
  }, [filters]);

  const groupedByFamily = useMemo(() => {
    const groups: Record<string, ColorEntry[]> = {};
    for (const family of FAMILIES) {
      const familyColors = filteredColors.filter(c => c.family === family);
      if (familyColors.length > 0) {
        groups[family] = familyColors;
      }
    }
    return groups;
  }, [filteredColors]);

  const activeFilterCount =
    (filters.levelMin !== 1 || filters.levelMax !== 10 ? 1 : 0) +
    filters.tones.length +
    filters.families.length +
    (filters.searchQuery ? 1 : 0);

  return { filters, updateFilter, clearFilters, filteredColors, groupedByFamily, activeFilterCount };
}

/* ─── Level Badge Color ─── */
function getLevelColor(level: number): string {
  const colors = [
    '#0A0A0A', '#1A1A1A', '#3D2B1F', '#5C4033', '#8B7355',
    '#A0826D', '#C4A882', '#D4B896', '#E2C9A0', '#F5DEB3'
  ];
  return colors[level - 1] || '#888';
}

/* ─── Navigation Bar ─── */
function NavBar({ onSearchClick }: { onSearchClick: () => void }) {
  const { lang, setLang, t } = useLanguage();
  const { colors: compareColors } = useComparison();

  const languages: { code: typeof lang; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
    { code: 'it', label: 'IT' },
    { code: 'ru', label: 'RU' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6"
      style={{ height: 52, backgroundColor: '#000000' }}
    >
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 20,
          fontWeight: 500,
          color: '#fff',
          textTransform: 'uppercase' as const,
          letterSpacing: '0.06em',
        }}
      >
        NOUVELLE
      </div>

      <div className="flex items-center gap-1">
        {languages.map(l => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className="relative px-2 py-1 transition-all duration-200"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              fontWeight: lang === l.code ? 600 : 400,
              color: lang === l.code ? '#fff' : '#888',
              letterSpacing: '0.06em',
            }}
          >
            {l.label}
            {lang === l.code && (
              <motion.div
                layoutId="lang-indicator"
                className="absolute bottom-0 left-2 right-2"
                style={{ height: 2, backgroundColor: '#fff' }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onSearchClick}
          className="text-white hover:text-gray-300 transition-colors"
          aria-label={t.nav.search}
        >
          <Search size={20} />
        </button>
        <button
          className="text-white hover:text-gray-300 transition-colors relative"
          aria-label={t.nav.compare}
        >
          <GitCompare size={20} />
          {compareColors.length > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 flex items-center justify-center rounded-full text-white"
              style={{
                width: 16,
                height: 16,
                fontSize: 10,
                fontWeight: 700,
                backgroundColor: '#D4A574',
              }}
            >
              {compareColors.length}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection({
  filters,
  updateFilter,
  clearFilters,
  activeFilterCount,
  isSearchOpen,
}: {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;
  activeFilterCount: number;
  isSearchOpen: boolean;
}) {
  const { t, lang } = useLanguage();

  return (
    <div
      className="relative"
      style={{
        padding: '80px 24px 24px',
        background: 'linear-gradient(135deg, rgba(212,165,116,0.12) 0%, transparent 50%)',
      }}
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(28px, 4vw, 36px)',
              fontWeight: 500,
              textTransform: 'uppercase' as const,
              letterSpacing: '0.04em',
              color: '#111',
            }}
          >
            {t.hero.title}
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: '#555',
              marginTop: 4,
            }}
          >
            {t.hero.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
              style={{
                background: '#fff',
                border: '1px solid #E2D5C8',
                borderRadius: 6,
                padding: '8px 16px',
                width: '100%',
                maxWidth: 360,
              }}
            >
              <Search size={16} color="#888" />
              <input
                type="text"
                value={filters.searchQuery}
                onChange={e => updateFilter('searchQuery', e.target.value)}
                placeholder={t.filters.searchPlaceholder}
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 13, color: '#111' }}
                autoFocus
              />
              {filters.searchQuery && (
                <button onClick={() => updateFilter('searchQuery', '')}>
                  <X size={14} color="#888" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 space-y-4">
        {/* Level Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#333' }}>
              {t.filters.level}: {filters.levelMin} - {filters.levelMax}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={10}
              value={filters.levelMin}
              onChange={e => updateFilter('levelMin', Math.min(Number(e.target.value), filters.levelMax))}
              className="flex-1 accent-[#D4A574]"
            />
            <input
              type="range"
              min={1}
              max={10}
              value={filters.levelMax}
              onChange={e => updateFilter('levelMax', Math.max(Number(e.target.value), filters.levelMin))}
              className="flex-1 accent-[#D4A574]"
            />
          </div>
          <div className="flex justify-between mt-1">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} style={{ fontSize: 10, color: '#888', fontFamily: 'var(--font-body)' }}>{i + 1}</span>
            ))}
          </div>
        </div>

        {/* Tone Tags */}
        <div>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#333', display: 'block', marginBottom: 8 }}>
            {t.filters.tone}
          </span>
          <div className="flex flex-wrap gap-2">
            {TONE_TAGS.map(tone => {
              const isActive = filters.tones.includes(tone);
              return (
                <button
                  key={tone}
                  onClick={() => {
                    updateFilter('tones', isActive ? filters.tones.filter(t => t !== tone) : [...filters.tones, tone]);
                  }}
                  className="px-3 py-1.5 transition-all duration-150"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.08em',
                    borderRadius: 16,
                    border: isActive ? 'none' : '1px solid #E2D5C8',
                    backgroundColor: isActive ? '#D4A574' : '#F3EDE7',
                    color: isActive ? '#fff' : '#555',
                  }}
                >
                  {t.tones[tone] || tone}
                </button>
              );
            })}
          </div>
        </div>

        {/* Family Tags */}
        <div>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#333', display: 'block', marginBottom: 8 }}>
            {t.filters.family}
          </span>
          <div className="flex flex-wrap gap-2">
            {FAMILY_TAGS.map(family => {
              const isActive = filters.families.includes(family);
              return (
                <button
                  key={family}
                  onClick={() => {
                    updateFilter('families', isActive ? filters.families.filter(f => f !== family) : [...filters.families, family]);
                  }}
                  className="px-3 py-1.5 transition-all duration-150"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase' as const,
                    letterSpacing: '0.08em',
                    borderRadius: 16,
                    border: isActive ? 'none' : '1px solid #E2D5C8',
                    backgroundColor: isActive ? (FAMILY_HEADER_COLORS[family] || '#D4A574') : '#F3EDE7',
                    color: isActive ? '#fff' : '#555',
                  }}
                >
                  {FAMILY_NAMES[family]?.[lang] || family}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 px-3 py-1 text-xs transition-colors"
              style={{ fontFamily: 'var(--font-body)', color: '#888', border: '1px solid #E2D5C8', borderRadius: 16 }}
            >
              <X size={12} />
              {t.filters.clearAll}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Lightness Visualizer ─── */
function LightnessVisualizer({ activeTone }: { activeTone: string | null }) {
  const gradient = activeTone ? TONE_GRADIENTS[activeTone] || TONE_GRADIENTS.ALL : TONE_GRADIENTS.ALL;

  return (
    <div style={{ position: 'relative', height: 32, width: '100%', marginBottom: 24, padding: '0 24px' }}>
      <div
        style={{
          position: 'absolute',
          top: 8,
          left: 24,
          right: 24,
          height: 16,
          borderRadius: 8,
          background: gradient,
          transition: 'background 0.3s ease',
        }}
      />
      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: `calc(24px + ${(i / 9) * 100}% - ${(i / 9) * 48}px)`,
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: 1, height: 6, backgroundColor: '#999' }} />
          <span style={{ fontSize: 10, color: '#888', marginTop: 2, fontFamily: 'var(--font-body)' }}>
            {i + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Swatch Card ─── */
function SwatchCard({
  color,
  onClick,
  isFiltered,
}: {
  color: ColorEntry;
  onClick: () => void;
  isFiltered: boolean;
}) {
  const { lang, isRTL } = useLanguage();
  const { addColor, removeColor, isInComparison } = useComparison();
  const [imgLoaded, setImgLoaded] = useState(false);

  const inCompare = isInComparison(color.code);
  const toneColor = TONE_COLORS[color.tone] || '#888';

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="group cursor-pointer"
      style={{ backgroundColor: '#fff', border: '1px solid #E2D5C8' }}
      onClick={onClick}
    >
      {/* Swatch Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
        {!imgLoaded && (
          <div
            className="absolute inset-0 animate-pulse"
            style={{ background: 'linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }}
          />
        )}
        <img
          src={color.image}
          alt={color.names[lang]}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
          style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.3s ease, transform 0.2s ease' }}
          onLoad={() => setImgLoaded(true)}
        />

        {/* Hover Actions */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={e => {
              e.stopPropagation();
              inCompare ? removeColor(color.code) : addColor(color.code);
            }}
            className="p-1.5 rounded transition-colors"
            style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
            title={inCompare ? 'Remove from compare' : 'Add to compare'}
          >
            {inCompare ? <Minus size={14} /> : <Plus size={14} />}
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-3" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: 'var(--font-code)',
              fontSize: 18,
              fontWeight: 700,
              color: '#111',
            }}
          >
            {color.code}
          </span>
          <div
            className="rounded-full"
            style={{ width: 6, height: 6, backgroundColor: getLevelColor(color.level) }}
          />
        </div>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: '#555',
            marginTop: 2,
          }}
        >
          {color.names[lang]}
        </p>
      </div>

      {/* Tone Bar */}
      <div
        className={isFiltered ? 'active-match' : ''}
        style={{
          height: 4,
          backgroundColor: toneColor,
          transition: 'transform 0.3s ease',
        }}
      />
    </motion.div>
  );
}

/* ─── Family Section ─── */
function FamilySection({
  family,
  colors,
  familyRef,
  onColorClick,
  activeTone,
}: {
  family: string;
  colors: ColorEntry[];
  familyRef: (el: HTMLDivElement | null) => void;
  onColorClick: (color: ColorEntry) => void;
  activeTone: string | null;
}) {
  const { lang } = useLanguage();
  const headerColor = FAMILY_HEADER_COLORS[family] || '#333';
  const familyName = FAMILY_NAMES[family]?.[lang] || family;

  return (
    <motion.div
      ref={familyRef}
      data-family={family}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px 0px -70% 0px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Family Header */}
      <div
        className="flex items-center justify-center"
        style={{
          height: 32,
          backgroundColor: headerColor,
          marginTop: 24,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase' as const,
            letterSpacing: '0.08em',
            color: '#fff',
          }}
        >
          {familyName}
        </span>
      </div>

      {/* Color Grid */}
      <div
        className="grid gap-px"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          backgroundColor: '#E2D5C8',
        }}
      >
        {colors.map(color => (
          <SwatchCard
            key={color.code}
            color={color}
            onClick={() => onColorClick(color)}
            isFiltered={!!activeTone && activeTone === color.tone}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Color Detail Drawer ─── */
function ColorDetailDrawer({
  color,
  onClose,
}: {
  color: ColorEntry;
  onClose: () => void;
}) {
  const { lang, t, isRTL } = useLanguage();
  const { addColor, isInComparison } = useComparison();
  const [imgLoaded, setImgLoaded] = useState(false);

  const familyColor = FAMILY_HEADER_COLORS[color.family] || '#333';
  const inCompare = isInComparison(color.code);

  const relatedColors = useMemo(() => {
    return ALL_COLORS.filter(
      c => c.code !== color.code && (c.family === color.family || Math.abs(c.level - color.level) <= 1)
    ).slice(0, 6);
  }, [color]);

  const handleShare = async () => {
    const shareData = `${color.code} - ${color.names.en}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Nouvelle Color', text: shareData }); } catch { /* ignore */ }
    } else {
      navigator.clipboard.writeText(shareData);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Drawer */}
      <motion.div
        className="relative overflow-y-auto"
        style={{
          width: 'clamp(360px, 40vw, 450px)',
          maxWidth: '100vw',
          backgroundColor: '#FCF6F0',
        }}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full transition-colors"
          style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
        >
          <X size={18} />
        </button>

        {/* Large Swatch Image */}
        <div className="relative" style={{ height: 320 }}>
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse" style={{ backgroundColor: '#eee' }} />
          )}
          <img
            src={color.image}
            alt={color.names[lang]}
            className="w-full h-full object-cover"
            style={{ opacity: imgLoaded ? 1 : 0 }}
            onLoad={() => setImgLoaded(true)}
          />
        </div>

        {/* Info */}
        <div className="p-6 space-y-6" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
          {/* Code & Name */}
          <div>
            <span
              className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-white rounded-full uppercase"
              style={{ backgroundColor: familyColor, fontFamily: 'var(--font-body)', letterSpacing: '0.06em' }}
            >
              {FAMILY_NAMES[color.family]?.[lang] || color.family}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: 32,
                fontWeight: 700,
                color: '#111',
              }}
            >
              {color.code}
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 20,
                fontWeight: 500,
                color: '#333',
                marginTop: 4,
              }}
            >
              {color.names[lang]}
            </p>
          </div>

          {/* Color Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#F3EDE7' }}>
              <span className="block text-xs uppercase tracking-wider" style={{ color: '#888', fontFamily: 'var(--font-body)' }}>
                {t.detail.level}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span style={{ fontFamily: 'var(--font-code)', fontSize: 18, fontWeight: 600, color: '#111' }}>
                  {color.level}
                </span>
                <div className="flex gap-px flex-1">
                  {Array.from({ length: 10 }, (_, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm"
                      style={{
                        height: 4,
                        backgroundColor: i < color.level ? getLevelColor(color.level) : '#E2D5C8',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg" style={{ backgroundColor: '#F3EDE7' }}>
              <span className="block text-xs uppercase tracking-wider" style={{ color: '#888', fontFamily: 'var(--font-body)' }}>
                {t.detail.tone}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: TONE_COLORS[color.tone] }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#111' }}>
                  {t.tones[color.tone] || color.tone}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg" style={{ backgroundColor: '#F3EDE7' }}>
              <span className="block text-xs uppercase tracking-wider" style={{ color: '#888', fontFamily: 'var(--font-body)' }}>
                {t.detail.coverage}
              </span>
              <span className="block mt-1" style={{ fontFamily: 'var(--font-code)', fontSize: 16, fontWeight: 600, color: '#111' }}>
                {color.coverage || 'N/A'}
              </span>
            </div>
          </div>

          {/* Multilingual Names */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#333', marginBottom: 8 }}>
              Names
            </h3>
            <div className="space-y-2">
              {(['en', 'ar', 'it', 'ru'] as const).map(l => (
                <div key={l} className="flex justify-between items-center py-1.5 border-b" style={{ borderColor: '#E2D5C8', direction: l === 'ar' ? 'rtl' : 'ltr' }}>
                  <span className="text-xs uppercase" style={{ color: '#888', fontFamily: 'var(--font-body)' }}>{l}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: l === lang ? '#111' : '#555', fontWeight: l === lang ? 600 : 400 }}>
                    {color.names[l]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mix Predictor */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#F8F4F0' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#333' }}>
              {t.detail.mixPredictor}
            </h3>
            <p style={{ fontSize: 11, color: '#666', marginTop: 4, marginBottom: 12 }}>
              {t.detail.mixDescription}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(TONE_MODIFIERS).map(([tone, mod]) => {
                const predictedLevel = Math.max(1, Math.min(10, color.level + mod.levelShift));
                return (
                  <div
                    key={tone}
                    className="p-3 rounded-md transition-all hover:border-[#D4A574]"
                    style={{ backgroundColor: '#fff', border: '1px solid #E2D5C8' }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: TONE_COLORS[tone as keyof typeof TONE_COLORS] || '#888' }} />
                      <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', color: '#333', fontFamily: 'var(--font-body)' }}>
                        + {t.tones[tone] || tone}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>
                      Level {predictedLevel} · {mod.warmth > 0 ? 'Warmer' : 'Cooler'}
                    </div>
                    <div style={{ fontSize: 10, color: '#888', marginTop: 2 }}>
                      {mod.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Colors */}
          {relatedColors.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#333', marginBottom: 8 }}>
                {t.detail.relatedColors}
              </h3>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {relatedColors.map(rc => (
                  <button
                    key={rc.code}
                    onClick={() => onClose()}
                    className="flex-shrink-0 text-left"
                    style={{ width: 80 }}
                  >
                    <img
                      src={rc.image}
                      alt={rc.names[lang]}
                      className="w-full rounded-md object-cover"
                      style={{ height: 60 }}
                    />
                    <span className="block mt-1" style={{ fontSize: 10, fontFamily: 'var(--font-code)', fontWeight: 600, color: '#111' }}>
                      {rc.code}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => addColor(color.code)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-md transition-colors"
              style={{
                border: '1px solid #111',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                fontWeight: 500,
                color: '#111',
              }}
            >
              {inCompare ? <Check size={16} /> : <Plus size={16} />}
              {t.detail.addToCompare}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-colors"
              style={{
                border: '1px solid #E2D5C8',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                color: '#555',
              }}
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Comparison Palette ─── */
function ComparisonPalette({ onViewComparison }: { onViewComparison: () => void }) {
  const { colors, removeColor, clearAll } = useComparison();
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  if (colors.length === 0) return null;

  const compareColors = colors.map(code => ALL_COLORS.find(c => c.code === code)).filter(Boolean) as ColorEntry[];

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          className="mx-auto mb-4 flex items-center gap-2 px-5 py-2.5 rounded-full text-white shadow-lg transition-transform active:scale-[0.98]"
          style={{ backgroundColor: '#111', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500 }}
        >
          <GitCompare size={16} />
          {t.comparison.viewComparison} ({colors.length})
        </button>
      ) : (
        <div
          className="border-t"
          style={{ backgroundColor: '#fff', borderColor: '#E2D5C8', height: 160 }}
        >
          <div className="flex items-center justify-between px-4 py-2 border-b" style={{ borderColor: '#E2D5C8' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {t.comparison.title} ({colors.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onViewComparison}
                className="px-3 py-1 text-xs rounded transition-colors"
                style={{ backgroundColor: '#111', color: '#fff' }}
              >
                {t.comparison.viewComparison}
              </button>
              <button onClick={() => clearAll()} style={{ color: '#888' }}>
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto p-4">
            {compareColors.map(color => (
              <div key={color.code} className="flex-shrink-0 relative" style={{ width: 80 }}>
                <button
                  onClick={() => removeColor(color.code)}
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full text-white z-10"
                  style={{ backgroundColor: '#888', fontSize: 10 }}
                >
                  <X size={10} />
                </button>
                <img
                  src={color.image}
                  alt={color.names.en}
                  className="w-full rounded object-cover"
                  style={{ height: 60 }}
                />
                <span className="block mt-1 text-center" style={{ fontSize: 10, fontFamily: 'var(--font-code)', fontWeight: 600 }}>
                  {color.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ─── Comparison Modal ─── */
function ComparisonModal({ onClose }: { onClose: () => void }) {
  const { colors, removeColor, clearAll } = useComparison();
  const { lang, t } = useLanguage();

  const compareColors = colors.map(code => ALL_COLORS.find(c => c.code === code)).filter(Boolean) as ColorEntry[];

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <motion.div
        className="relative rounded-xl overflow-hidden"
        style={{
          backgroundColor: '#FCF6F0',
          maxWidth: 1200,
          width: '100%',
          maxHeight: '90vh',
        }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: '#E2D5C8' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {t.comparison.title}
          </h2>
          <div className="flex items-center gap-3">
            <button onClick={clearAll} className="text-sm" style={{ color: '#888' }}>
              {t.comparison.clearAll}
            </button>
            <button onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="overflow-auto p-6">
          {compareColors.length === 0 ? (
            <p className="text-center py-12" style={{ color: '#888' }}>{t.comparison.empty}</p>
          ) : (
            <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${Math.min(compareColors.length, 6)}, minmax(140px, 1fr))` }}>
              {compareColors.map(color => (
                <div key={color.code} className="text-center">
                  <button
                    onClick={() => removeColor(color.code)}
                    className="mb-2 text-xs"
                    style={{ color: '#888' }}
                  >
                    {t.comparison.remove}
                  </button>
                  <img
                    src={color.image}
                    alt={color.names[lang]}
                    className="w-full rounded-lg object-cover mb-3"
                    style={{ height: 180 }}
                  />
                  <h3 style={{ fontFamily: 'var(--font-code)', fontSize: 22, fontWeight: 700 }}>{color.code}</h3>
                  <p style={{ fontSize: 12, color: '#555' }}>{color.names[lang]}</p>

                  <div className="mt-3 space-y-2 text-left">
                    <div className="flex justify-between py-1 border-b" style={{ borderColor: '#E2D5C8' }}>
                      <span style={{ fontSize: 11, color: '#888' }}>{t.detail.level}</span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{color.level}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b" style={{ borderColor: '#E2D5C8' }}>
                      <span style={{ fontSize: 11, color: '#888' }}>{t.detail.tone}</span>
                      <span style={{ fontSize: 12 }}>{t.tones[color.tone] || color.tone}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b" style={{ borderColor: '#E2D5C8' }}>
                      <span style={{ fontSize: 11, color: '#888' }}>{t.detail.family}</span>
                      <span style={{ fontSize: 12 }}>{FAMILY_NAMES[color.family]?.[lang] || color.family}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b" style={{ borderColor: '#E2D5C8' }}>
                      <span style={{ fontSize: 11, color: '#888' }}>{t.detail.coverage}</span>
                      <span style={{ fontSize: 12 }}>{color.coverage || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Family Nav Scroll Spy ─── */
function FamilyNav({ activeFamily }: { activeFamily: string }) {
  const { lang } = useLanguage();
  const families = Array.from(new Set(ALL_COLORS.map(c => c.family)));

  return (
    <ul
      className="sticky top-20 hidden xl:flex flex-col items-center py-4"
      style={{ width: 28, zIndex: 40 }}
    >
      {families.map(family => (
        <li key={family} className="mb-2">
          <a
            href={`#family-${family}`}
            onClick={e => {
              e.preventDefault();
              document.querySelector(`[data-family="${family}"]`)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="block transition-opacity duration-200 rounded-sm"
            style={{
              width: 4,
              height: 32,
              backgroundColor: FAMILY_HEADER_COLORS[family] || '#CCC',
              opacity: activeFamily === family ? 1 : 0.3,
            }}
            title={FAMILY_NAMES[family]?.[lang] || family}
          />
        </li>
      ))}
    </ul>
  );
}

/* ─── Main App Content ─── */
function AppContent() {
  const { filters, updateFilter, clearFilters, groupedByFamily, activeFilterCount } = useFilters();
  const { isRTL } = useLanguage();
  const { showToast } = useComparison();
  const [selectedColor, setSelectedColor] = useState<ColorEntry | null>(null);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [activeFamily, setActiveFamily] = useState('');

  const familyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveFamily(entry.target.getAttribute('data-family') || '');
          }
        });
      },
      { rootMargin: '-100px 0px -70% 0px', threshold: 0 }
    );

    Object.values(familyRefs.current).forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [groupedByFamily]);

  const activeTone = filters.tones.length === 1 ? filters.tones[0] : null;

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
      <NavBar onSearchClick={() => setSearchOpen(!isSearchOpen)} />

      <HeroSection
        filters={filters}
        updateFilter={updateFilter}
        clearFilters={clearFilters}
        activeFilterCount={activeFilterCount}
        isSearchOpen={isSearchOpen}
      />

      <LightnessVisualizer activeTone={activeTone} />

      {/* Catalog Grid */}
      <div className="flex" style={{ padding: '0 24px', paddingBottom: 120 }}>
        <FamilyNav activeFamily={activeFamily} />

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="popLayout">
            {Object.entries(groupedByFamily).map(([family, colors]) => (
              <FamilySection
                key={family}
                family={family}
                colors={colors}
                familyRef={el => { familyRefs.current[family] = el; }}
                onColorClick={setSelectedColor}
                activeTone={activeTone}
              />
            ))}
          </AnimatePresence>

          {Object.keys(groupedByFamily).length === 0 && (
            <div className="text-center py-20">
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 18, color: '#888' }}>
                No colors match your filters
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 rounded-md text-white transition-colors"
                style={{ backgroundColor: '#D4A574' }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Color Detail Drawer */}
      <AnimatePresence>
        {selectedColor && (
          <ColorDetailDrawer
            color={selectedColor}
            onClose={() => setSelectedColor(null)}
          />
        )}
      </AnimatePresence>

      {/* Comparison Palette */}
      <ComparisonPalette onViewComparison={() => setShowComparison(true)} />

      {/* Comparison Modal */}
      <AnimatePresence>
        {showComparison && (
          <ComparisonModal onClose={() => setShowComparison(false)} />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed bottom-24 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-white text-sm z-[80]"
            style={{ backgroundColor: '#111' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            Maximum 8 colors for comparison
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <LanguageProvider>
      <ComparisonProvider>
        <AppContent />
      </ComparisonProvider>
    </LanguageProvider>
  );
}

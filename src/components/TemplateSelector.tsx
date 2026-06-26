import React, { useState, useMemo } from 'react';
import { 
  Search, 
  HelpCircle, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  RotateCcw, 
  Dice5,
  Sparkles
} from 'lucide-react';
import { 
  IndustryType, 
  CardStyleType, 
  CardLayoutType, 
  CardTemplateConfig 
} from '../types';
import { 
  INDUSTRIES, 
  STYLES, 
  LAYOUTS, 
  getTemplateById, 
  filterTemplates 
} from '../utils/cardTemplates';

interface TemplateSelectorProps {
  currentTemplateId: number;
  onSelectTemplate: (id: number) => void;
  userName: string;
}

const LIMIT = 12;

export default function TemplateSelector({ 
  currentTemplateId, 
  onSelectTemplate,
  userName
}: TemplateSelectorProps) {
  const [industryFilter, setIndustryFilter] = useState<IndustryType | 'All'>('All');
  const [styleFilter, setStyleFilter] = useState<CardStyleType | 'All'>('All');
  const [layoutFilter, setLayoutFilter] = useState<CardLayoutType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [idInput, setIdInput] = useState('');
  const [page, setPage] = useState(0);

  // Filter & Paginate
  const queryResult = useMemo(() => {
    return filterTemplates({
      industry: industryFilter,
      style: styleFilter,
      layout: layoutFilter,
      searchQuery,
      limit: LIMIT,
      offset: page * LIMIT,
    });
  }, [industryFilter, styleFilter, layoutFilter, searchQuery, page]);

  const totalPages = Math.ceil(queryResult.total / LIMIT);

  const handleIdJump = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(idInput, 10);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 10000) {
      onSelectTemplate(parsed);
      setIdInput('');
    }
  };

  const selectRandom = () => {
    const randomId = Math.floor(Math.random() * 10000) + 1;
    onSelectTemplate(randomId);
  };

  const resetFilters = () => {
    setIndustryFilter('All');
    setStyleFilter('All');
    setLayoutFilter('All');
    setSearchQuery('');
    setPage(0);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and direct ID selector row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#0a0a0d] p-4 rounded-xl border border-neutral-900">
        <div className="md:col-span-6 relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search keywords (e.g. 'Gold', 'Cyber', 'Minimal')..."
            className="w-full pl-9 pr-4 py-2 bg-neutral-950 border border-neutral-850 hover:border-neutral-800 focus:border-[#FF6B00] rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]/30"
          />
        </div>

        <form onSubmit={handleIdJump} className="md:col-span-4 flex gap-2">
          <input
            type="number"
            min="1"
            max="10000"
            value={idInput}
            onChange={(e) => setIdInput(e.target.value)}
            placeholder="Go directly to #ID (1-10000)"
            className="flex-1 px-3 py-2 bg-neutral-950 border border-neutral-850 hover:border-neutral-800 focus:border-[#FF6B00] rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:ring-1 focus:ring-[#FF6B00]/30"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-[#FF6B00] border border-[#FF6B00] text-black rounded-xl text-xs font-black uppercase tracking-wider hover:bg-orange-600 transition-colors cursor-pointer"
          >
            Go
          </button>
        </form>

        <button
          onClick={selectRandom}
          className="md:col-span-2 py-2 px-3 bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-[#00C9A7] rounded-xl text-xs font-bold hover:bg-[#00C9A7]/20 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Dice5 className="w-4 h-4 animate-spin-slow" />
          <span>Shuffle</span>
        </button>
      </div>

      {/* Filter Chips controls container */}
      <div className="bg-[#0a0a0d] p-5 rounded-2xl border border-neutral-900 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-950 pb-2">
          <span className="text-xs font-extrabold text-[#FF6B00] flex items-center gap-2 tracking-wider font-mono">
            <Filter className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>CATEGORIES & DESIGN FILTERS (10,000 COMBINATIONS)</span>
          </span>
          <button 
            onClick={resetFilters}
            className="text-[10px] font-bold text-neutral-400 hover:text-[#FF6B00] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* 1. Industry Category */}
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 mb-2 uppercase tracking-widest font-mono">Industry Sector</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => { setIndustryFilter('All'); setPage(0); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                industryFilter === 'All'
                  ? 'bg-[#FF6B00] text-black font-extrabold shadow-sm'
                  : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850'
              }`}
            >
              All Industries
            </button>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => { setIndustryFilter(ind); setPage(0); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  industryFilter === ind
                    ? 'bg-[#FF6B00] text-black font-extrabold shadow-sm'
                    : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Visual Style Vibe */}
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 mb-2 uppercase tracking-widest font-mono">Visual Vibe & Canvas Style</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => { setStyleFilter('All'); setPage(0); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                styleFilter === 'All'
                  ? 'bg-amber-500 text-black font-extrabold shadow-sm'
                  : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850'
              }`}
            >
              All Vibes
            </button>
            {STYLES.map((st) => (
              <button
                key={st}
                onClick={() => { setStyleFilter(st); setPage(0); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  styleFilter === st
                    ? 'bg-amber-500 text-black font-extrabold shadow-sm'
                    : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-850'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Card Layout Alignments */}
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 mb-2 uppercase tracking-widest font-mono">Layout Format</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => { setLayoutFilter('All'); setPage(0); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                layoutFilter === 'All'
                  ? 'bg-white text-black font-extrabold shadow-sm'
                  : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-855'
              }`}
            >
              All Layouts
            </button>
            {LAYOUTS.map((lay) => (
              <button
                key={lay}
                onClick={() => { setLayoutFilter(lay); setPage(0); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  layoutFilter === lay
                    ? 'bg-white text-black font-extrabold shadow-sm'
                    : 'bg-neutral-950 hover:bg-neutral-900 text-neutral-400 border border-neutral-855'
                }`}
              >
                {lay}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Results count and Navigation */}
      <div className="flex items-center justify-between bg-[#0a0a0d] border border-neutral-900 p-4 rounded-xl">
        <p className="text-xs text-neutral-400 font-medium">
          Found <span className="font-extrabold text-[#FF6B00]">{queryResult.total}</span> matching styles
          {queryResult.total > 0 && ` (Showing page ${page + 1} of ${totalPages})`}
        </p>

        {totalPages > 1 && (
          <div className="flex gap-1">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 0}
              className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 rounded-lg disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages - 1}
              className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 rounded-lg disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Visual Template Tiles Grid */}
      {queryResult.ids.length === 0 ? (
        <div className="text-center py-10 bg-[#0a0a0d] rounded-2xl border border-neutral-900">
          <HelpCircle className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-neutral-400">No template styles match your selected filters</p>
          <p className="text-xs text-neutral-500 mt-0.5 font-mono">Try resetting the filters or tweaking your search key.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {queryResult.ids.map((id) => {
            const temp = getTemplateById(id);
            const isSelected = id === currentTemplateId;
            return (
              <div
                key={id}
                onClick={() => onSelectTemplate(id)}
                className={`group rounded-xl p-3.5 border text-left cursor-pointer transition-all hover:scale-102 flex flex-col justify-between h-[125px] overflow-hidden ${
                  isSelected 
                    ? 'border-[#FF6B00] bg-[#FF6B00]/10 shadow-lg ring-1 ring-[#FF6B00]/40' 
                    : temp.style === 'Ultra Minimal' 
                      ? 'border-neutral-900 bg-neutral-950/60 text-white' 
                      : 'border-neutral-900 bg-neutral-900/60 text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-extrabold tracking-wider uppercase truncate opacity-60 font-mono">
                      {temp.industry}
                    </span>
                    <span className={`text-[9px] font-mono font-black ${isSelected ? 'text-[#FF6B00]' : 'text-neutral-500'}`}>
                      #{id.toString().padStart(4, '0')}
                    </span>
                  </div>
                  
                  {/* Miniature mockup preview of Card text */}
                  <h4 className="text-xs font-black truncate leading-tight uppercase font-sans">
                    {userName || 'John Doe'}
                  </h4>
                  <p className="text-[10px] opacity-80 truncate uppercase tracking-tight" style={{ color: isSelected ? '#FF6B00' : temp.colorPalette.secondary }}>
                    {temp.style}
                  </p>
                </div>

                <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[8px] tracking-wider uppercase">
                  <span className="opacity-60">{temp.layout.replace(' ', '')}</span>
                  {isSelected ? (
                    <span className="bg-[#FF6B00] text-black font-black px-1.5 py-0.5 rounded-xs">Active</span>
                  ) : (
                    <span className="opacity-40 group-hover:opacity-100 group-hover:text-[#FF6B00] transition-colors font-bold">Apply</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

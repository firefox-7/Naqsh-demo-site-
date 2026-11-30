import React, { useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  title: string;
  body: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenIndex?: number | null;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenIndex = null,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const btnId = `${baseId}-btn-${idx}`;

        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden transition-colors"
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full min-h-[52px] px-5 py-4 flex items-center justify-between gap-4 text-left text-[#0B2A5C] font-semibold text-sm sm:text-base hover:bg-[#E8F6F5]/40 transition-colors cursor-pointer"
            >
              <span>{item.title}</span>
              <span
                className={`w-8 h-8 rounded-xl bg-[#E8F6F5] text-[#06A79B] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 bg-[#06A79B] text-white' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`accordion-grid ${isOpen ? 'is-open' : ''}`}
            >
              <div className="accordion-inner">
                <div className="px-5 pb-4 pt-1 text-sm text-[#475569] leading-relaxed border-t border-slate-100">
                  {item.body}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export interface TabOption {
  id: string;
  label: string;
}

interface SlidingTabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
}

export const SlidingTabs: React.FC<SlidingTabsProps> = ({
  tabs,
  activeTab,
  onChange,
  ariaLabel = 'Section tabs',
}) => {
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeTab)
  );
  const count = tabs.length || 1;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="relative grid border-b border-slate-200 bg-white rounded-t-2xl overflow-hidden"
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {tabs.map((tab) => {
        const isSelected = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(tab.id)}
            className={`min-h-[48px] px-3 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center truncate ${
              isSelected
                ? 'text-[#0B2A5C]'
                : 'text-[#475569] hover:text-[#0B2A5C]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] bg-[#06A79B] rounded-t-full transition-transform duration-250 ease-out"
        style={{
          width: `${100 / count}%`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
    </div>
  );
};

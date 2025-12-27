import * as React from 'react';
import { cn } from '../../utils/cn';

export type TabsVariant = 'line' | 'enclosed' | 'pills';
export type TabsSize = 'sm' | 'md' | 'lg';

export interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface TabsProps {
  /** Tabs configuration */
  tabs: Tab[];
  /** Active tab ID */
  activeTab?: string;
  /** Default active tab ID */
  defaultActiveTab?: string;
  /** Callback when tab changes */
  onChange?: (tabId: string) => void;
  /** Visual variant */
  variant?: TabsVariant;
  /** Size */
  size?: TabsSize;
  /** Full width tabs */
  fullWidth?: boolean;
  /** Custom className */
  className?: string;
}

const variantStyles: Record<TabsVariant, { list: string; tab: string; activeTab: string }> = {
  line: {
    list: 'border-b-2 border-neutral-200',
    tab: cn(
      'border-b-2 border-transparent -mb-0.5',
      'text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
    ),
    activeTab: 'border-brand-500 text-brand-600',
  },
  enclosed: {
    list: 'border-b border-neutral-200',
    tab: cn(
      'border border-transparent rounded-t-lg -mb-px',
      'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
    ),
    activeTab: 'bg-white border-neutral-200 border-b-white text-brand-600',
  },
  pills: {
    list: 'gap-2',
    tab: cn(
      'rounded-full',
      'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
    ),
    activeTab: 'bg-brand-500 text-white hover:bg-brand-600 hover:text-white',
  },
};

const sizeStyles: Record<TabsSize, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-4 py-2 text-base gap-2',
  lg: 'px-5 py-2.5 text-lg gap-2.5',
};

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      tabs,
      activeTab: controlledActiveTab,
      defaultActiveTab,
      onChange,
      variant = 'line',
      size = 'md',
      fullWidth = false,
      className,
    },
    ref
  ) => {
    const [internalActiveTab, setInternalActiveTab] = React.useState(
      defaultActiveTab || tabs[0]?.id
    );

    const activeTab = controlledActiveTab ?? internalActiveTab;
    const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.content;

    const handleTabClick = (tabId: string) => {
      if (!controlledActiveTab) {
        setInternalActiveTab(tabId);
      }
      onChange?.(tabId);
    };

    return (
      <div ref={ref} className={cn('flex flex-col', className)}>
        <div
          role="tablist"
          className={cn(
            'flex',
            variantStyles[variant].list,
            fullWidth && 'w-full'
          )}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                disabled={tab.disabled}
                onClick={() => handleTabClick(tab.id)}
                className={cn(
                  'inline-flex items-center justify-center font-medium',
                  'transition-all duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/20',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  variantStyles[variant].tab,
                  isActive && variantStyles[variant].activeTab,
                  sizeStyles[size],
                  fullWidth && 'flex-1'
                )}
              >
                {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
                {tab.label}
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          className="py-4"
        >
          {activeTabContent}
        </div>
      </div>
    );
  }
);

Tabs.displayName = 'Tabs';

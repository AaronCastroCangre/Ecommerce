import * as React from 'react';
import { cn } from '../../utils/cn';

export type SelectVariant = 'outline' | 'filled';
export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Options to display */
  options: SelectOption[];
  /** Currently selected value */
  value?: string;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Placeholder text when no value selected */
  placeholder?: string;
  /** Visual style variant */
  variant?: SelectVariant;
  /** Size of the select */
  size?: SelectSize;
  /** Label text */
  label?: string;
  /** Helper text displayed below the select */
  helperText?: string;
  /** Error message (also sets error state) */
  error?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Makes the select take full width */
  fullWidth?: boolean;
  /** Enable search/filter */
  searchable?: boolean;
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Custom className */
  className?: string;
}

const variantStyles: Record<SelectVariant, string> = {
  outline: cn(
    'border-2 border-neutral-300 bg-white',
    'hover:border-neutral-400',
    'focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
  ),
  filled: cn(
    'border-2 border-transparent bg-neutral-100',
    'hover:bg-neutral-200',
    'focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
  ),
};

const errorVariantStyles: Record<SelectVariant, string> = {
  outline: cn(
    'border-negative-500',
    'hover:border-negative-600',
    'focus:border-negative-500 focus:ring-2 focus:ring-negative-500/20'
  ),
  filled: cn(
    'border-negative-500 bg-negative-50',
    'hover:bg-negative-100',
    'focus:bg-white focus:border-negative-500 focus:ring-2 focus:ring-negative-500/20'
  ),
};

const sizeStyles: Record<SelectSize, string> = {
  sm: 'h-8 text-sm px-3',
  md: 'h-10 text-base px-4',
  lg: 'h-12 text-lg px-5',
};

const labelSizeStyles: Record<SelectSize, string> = {
  sm: 'text-xs mb-1',
  md: 'text-sm mb-1.5',
  lg: 'text-base mb-2',
};

const ChevronIcon = ({ className, isOpen }: { className?: string; isOpen: boolean }) => (
  <svg
    className={cn('transition-transform duration-200', isOpen && 'rotate-180', className)}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width="20"
    height="20"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width="16"
    height="16"
  >
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width="16"
    height="16"
  >
    <path
      fillRule="evenodd"
      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
      clipRule="evenodd"
    />
  </svg>
);

export const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select an option',
      variant = 'outline',
      size = 'md',
      label,
      helperText,
      error,
      disabled = false,
      required = false,
      fullWidth = false,
      searchable = false,
      searchPlaceholder = 'Search...',
      className,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [highlightedIndex, setHighlightedIndex] = React.useState(-1);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const listRef = React.useRef<HTMLUListElement>(null);
    const searchInputRef = React.useRef<HTMLInputElement>(null);

    const hasError = Boolean(error);
    const selectedOption = options.find((opt) => opt.value === value);

    const filteredOptions = React.useMemo(() => {
      if (!searchQuery) return options;
      return options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }, [options, searchQuery]);

    const handleToggle = () => {
      if (disabled) return;
      setIsOpen((prev) => !prev);
      setSearchQuery('');
      setHighlightedIndex(-1);
    };

    const handleSelect = (optionValue: string) => {
      onChange?.(optionValue);
      setIsOpen(false);
      setSearchQuery('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const option = filteredOptions[highlightedIndex];
            if (option && !option.disabled) {
              handleSelect(option.value);
            }
          } else {
            setIsOpen(true);
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setSearchQuery('');
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            setHighlightedIndex((prev) => {
              const next = prev + 1;
              return next >= filteredOptions.length ? 0 : next;
            });
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (isOpen) {
            setHighlightedIndex((prev) => {
              const next = prev - 1;
              return next < 0 ? filteredOptions.length - 1 : next;
            });
          }
          break;
      }
    };

    // Close on outside click
    React.useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setIsOpen(false);
          setSearchQuery('');
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Focus search input when opened
    React.useEffect(() => {
      if (isOpen && searchable && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, [isOpen, searchable]);

    // Scroll highlighted option into view
    React.useEffect(() => {
      if (isOpen && highlightedIndex >= 0 && listRef.current) {
        const item = listRef.current.children[highlightedIndex] as HTMLElement;
        item?.scrollIntoView({ block: 'nearest' });
      }
    }, [highlightedIndex, isOpen]);

    return (
      <div ref={ref} className={cn('flex flex-col', fullWidth && 'w-full', className)}>
        {label && (
          <label
            className={cn(
              'font-medium text-neutral-700',
              labelSizeStyles[size],
              disabled && 'text-neutral-400'
            )}
          >
            {label}
            {required && <span className="text-negative-500 ml-1">*</span>}
          </label>
        )}

        <div ref={containerRef} className="relative">
          <button
            type="button"
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={cn(
              'w-full rounded-lg outline-none transition-all duration-200',
              'flex items-center justify-between gap-2',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-50',
              variantStyles[variant],
              hasError && errorVariantStyles[variant],
              sizeStyles[size],
              isOpen && 'border-brand-500 ring-2 ring-brand-500/20'
            )}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
          >
            <span className={cn(!selectedOption && 'text-neutral-400')}>
              {selectedOption?.label || placeholder}
            </span>
            <ChevronIcon isOpen={isOpen} className="text-neutral-500 flex-shrink-0" />
          </button>

          {isOpen && (
            <div
              className={cn(
                'absolute z-50 w-full mt-1',
                'bg-white border-2 border-neutral-200 rounded-lg shadow-lg',
                'overflow-hidden',
                'animate-in fade-in-0 zoom-in-95 duration-150'
              )}
            >
              {searchable && (
                <div className="p-2 border-b border-neutral-100">
                  <div className="relative">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setHighlightedIndex(0);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder={searchPlaceholder}
                      className={cn(
                        'w-full h-9 pl-9 pr-3 text-sm',
                        'border border-neutral-200 rounded-md',
                        'outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20',
                        'placeholder:text-neutral-400'
                      )}
                    />
                  </div>
                </div>
              )}

              <ul
                ref={listRef}
                role="listbox"
                className="max-h-60 overflow-auto py-1"
              >
                {filteredOptions.length === 0 ? (
                  <li className="px-4 py-3 text-sm text-neutral-500 text-center">
                    No options found
                  </li>
                ) : (
                  filteredOptions.map((option, index) => {
                    const isSelected = option.value === value;
                    const isHighlighted = index === highlightedIndex;

                    return (
                      <li
                        key={option.value}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => !option.disabled && handleSelect(option.value)}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        className={cn(
                          'px-4 py-2.5 text-sm cursor-pointer',
                          'flex items-center justify-between gap-2',
                          'transition-colors duration-100',
                          isHighlighted && 'bg-neutral-100',
                          isSelected && 'text-brand-600 font-medium',
                          option.disabled && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <span>{option.label}</span>
                        {isSelected && <CheckIcon className="text-brand-500 flex-shrink-0" />}
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </div>

        {(helperText || error) && (
          <p
            className={cn(
              'mt-1.5 text-sm',
              hasError ? 'text-negative-500' : 'text-neutral-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

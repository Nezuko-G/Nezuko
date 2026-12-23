"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { Search, X } from "lucide-react";
import { useDebounce } from "use-debounce";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SelectWithSearchProps<T> {
  label?: string;
  placeholder?: string;
  noResultsText?: string;
  options: T[];
  value: string;
  onChange: (value: string) => void;
  getOptionValue: (option: T) => string;
  getOptionLabel: (option: T) => string;
  searchFields: ((option: T) => string)[];
  error?: string;
}

export function SelectWithSearch<T>({
  label,
  placeholder = "Search...",
  noResultsText = "No results found",
  options,
  value,
  onChange,
  getOptionValue,
  getOptionLabel,
  searchFields,
  error,
}: SelectWithSearchProps<T>) {
  const [focused, setFocused] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 300);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const ignoreNextFocusRef = useRef(false);

  const selected = useMemo(
    () => options.find((opt) => getOptionValue(opt) === value),
    [options, value, getOptionValue]
  );

  const filtered = useMemo(() => {
    if (!debouncedQuery.trim()) return options;
    const q = debouncedQuery.toLowerCase();
    return options.filter((opt) =>
      searchFields.some((fn) => fn(opt).toLowerCase().includes(q))
    );
  }, [options, debouncedQuery, searchFields]);

  const selectedLabel = value && selected ? getOptionLabel(selected) : "";
  const showDropdown = focused && (query.trim().length > 0 || filtered.length > 0) && query !== selectedLabel;

  const open = useCallback(() => {
    if (ignoreNextFocusRef.current) {
      ignoreNextFocusRef.current = false;
      return;
    }
    setQuery(value ? getOptionLabel(selected!) : "");
    setFocused(true);
  }, [value, selected, getOptionLabel]);

  const close = useCallback(() => {
    setFocused(false);
    setActiveIndex(-1);
  }, []);

  const select = useCallback(
    (val: string) => {
      const option = options.find((o) => getOptionValue(o) === val);
      onChange(val);
      setQuery(option ? getOptionLabel(option) : "");
      setActiveIndex(-1);
      setFocused(false);
      inputRef.current?.blur();
    },
    [onChange, options, getOptionValue, getOptionLabel]
  );

  const handleInputChange = useCallback(
    (text: string) => {
      setQuery(text);
      if (value) onChange("");
      setActiveIndex(-1);
    },
    [value, onChange]
  );

  const clear = useCallback(() => {
    setQuery("");
    onChange("");
    setActiveIndex(-1);
    setFocused(true);
    inputRef.current?.focus();
  }, [onChange]);

  useEffect(() => {
    if (!focused) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close();
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        inputRef.current?.blur();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
      }
      if (e.key === "Enter" && activeIndex >= 0 && activeIndex < filtered.length) {
        e.preventDefault();
        select(getOptionValue(filtered[activeIndex]));
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [focused, filtered, activeIndex, close, select, getOptionValue]);

  useEffect(() => {
    if (focused && listRef.current && activeIndex >= 0) {
      const el = listRef.current.children[activeIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, focused]);

  return (
    <div className="relative flex flex-col gap-1.5" ref={containerRef}>
      {label && (
        <label className="text-xs font-semibold text-content-dark">
          {label} <span className="text-error-500">*</span>
        </label>
      )}

      <div className="relative">
        <Search
          size={14}
          className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-content-subtle"
        />
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={open}
          onBlur={close}
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            "w-full rounded-xl border bg-card py-2 pe-8 ps-9 text-sm text-content-dark shadow-xs outline-none transition-all placeholder:text-content-subtle",
            "hover:border-border-strong focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25",
            error
              ? "border-error-400 bg-error-50/40 focus:border-error-500 focus:ring-error-500/20"
              : "border-border-strong",
          )}
        />
        {(query || value) && (
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              ignoreNextFocusRef.current = true;
            }}
            onClick={clear}
            aria-label="Clear selection"
            className="absolute end-2.5 top-1/2 -translate-y-1/2 text-content-subtle transition-colors hover:text-content-dark"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute start-0 top-full z-[30] mt-1 w-full min-w-64 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
          >
            <div ref={listRef} className="max-h-52 overflow-y-auto p-1">
              {filtered.length === 0 && debouncedQuery.trim() ? (
                <div className="px-3 py-4 text-center text-sm text-content-subtle">
                  {noResultsText}
                </div>
              ) : (
                filtered.map((opt, i) => {
                  const val = getOptionValue(opt);
                  const isActive = i === activeIndex;
                  const isSelected = val === value;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => select(val)}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={cn(
                        "w-full rounded-lg px-3 py-2 text-start text-sm transition-colors",
                        isActive && "bg-primary-50",
                        isSelected
                          ? "font-semibold text-primary-700"
                          : "text-content-dark",
                      )}
                    >
                      {getOptionLabel(opt)}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <span className="text-xs font-medium text-error-600">{error}</span>}
    </div>
  );
}

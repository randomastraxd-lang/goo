"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown, Search, X } from "lucide-react";
import { ASSAM_DISTRICTS, ALL_LOCATIONS_LABEL } from "@/data/assam-districts";
import { cn } from "@/lib/utils";

interface DistrictSelectorProps {
  value: string;
  onChange: (district: string) => void;
  className?: string;
  label?: string;
  showAllOption?: boolean;
}

export function DistrictSelector({
  value,
  onChange,
  className,
  label = "Select District",
  showAllOption = true,
}: DistrictSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const options = showAllOption
    ? [ALL_LOCATIONS_LABEL, ...ASSAM_DISTRICTS]
    : [...ASSAM_DISTRICTS];

  const filtered = options.filter((d) =>
    d.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery("");
    }
  }, [open]);

  const displayValue = value || ALL_LOCATIONS_LABEL;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {label && (
        <label className="mb-2 flex items-center gap-1.5 text-sm font-medium text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-blue-600" />
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-between gap-3 rounded-2xl border border-white/70",
          "bg-white/60 px-4 py-3 text-left shadow-lg shadow-blue-500/5 backdrop-blur-xl",
          "transition-all duration-300 hover:border-blue-200/80 hover:bg-white/80 hover:shadow-blue-500/10",
          open && "border-blue-300/80 bg-white/85 ring-2 ring-blue-500/15"
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-md shadow-blue-500/25">
            <MapPin className="h-4 w-4" />
          </span>
          <span className="truncate text-sm font-semibold text-slate-900">{displayValue}</span>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-slate-400"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl",
              "border border-white/80 bg-white/90 shadow-2xl shadow-blue-500/15 backdrop-blur-2xl"
            )}
          >
            <div className="border-b border-slate-100/80 p-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search districts..."
                  className="w-full rounded-xl border border-slate-200/80 bg-white/80 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <ul
              role="listbox"
              className="max-h-56 overflow-y-auto overscroll-contain p-2"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-slate-400">
                  No districts found
                </li>
              ) : (
                filtered.map((district) => (
                  <li key={district} role="option" aria-selected={value === district}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(district);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        value === district
                          ? "bg-blue-50 font-semibold text-blue-700"
                          : "text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      <MapPin
                        className={cn(
                          "h-3.5 w-3.5 shrink-0",
                          value === district ? "text-blue-600" : "text-slate-400"
                        )}
                      />
                      {district}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

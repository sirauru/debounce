"use client";

import { Fragment, useId, useRef, useState, useEffect } from "react";
import type { KeyboardEvent } from "react";
import type { LayoutOption, LayoutStandard } from "@/data/layouts";

interface LayoutPickerProps {
  options: LayoutOption[];
  selectedId: string;
  disabled: boolean;
  onChange: (id: string) => void;
}

const STANDARDS: LayoutStandard[] = ["ANSI", "ISO"];
const POPUP_WIDTH = 200;
const EDGE_MARGIN = 16;

/*
 * DOCU: Layout dropdown grouped by ANSI and ISO. Locked while testing.
 * @param {LayoutOption[]} options - All layouts
 * @param {string} selectedId - Active layout id
 * @param {boolean} disabled - True while the test runs
 * @param {function} onChange - Called with the new layout id
 */
export default function LayoutPicker({
  options,
  selectedId,
  disabled,
  onChange,
}: LayoutPickerProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [alignRight, setAlignRight] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const ordered = STANDARDS.flatMap((standard) =>
    options.filter((item) => item.standard === standard),
  );
  const selectedIndex = Math.max(
    0,
    ordered.findIndex((item) => item.id === selectedId),
  );
  const selected = ordered[selectedIndex];
  const isOpen = open && !disabled;

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [isOpen]);

  const openList = () => {
    const rect = rootRef.current?.getBoundingClientRect();
    setAlignRight(
      rect ? rect.left + POPUP_WIDTH > window.innerWidth - EDGE_MARGIN : false,
    );
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const last = ordered.length - 1;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (isOpen) setActiveIndex((index) => Math.min(index + 1, last));
        else openList();
        break;
      case "ArrowUp":
        event.preventDefault();
        if (isOpen) setActiveIndex((index) => Math.max(index - 1, 0));
        else openList();
        break;
      case "Home":
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case "End":
        if (isOpen) {
          event.preventDefault();
          setActiveIndex(last);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (isOpen) choose(ordered[activeIndex].id);
        else openList();
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-label="Keyboard size"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen ? `${listId}-${ordered[activeIndex].id}` : undefined
        }
        disabled={disabled}
        onClick={() => (isOpen ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onKeyUp={(event) => {
          if (event.key === " ") event.preventDefault();
        }}
        className={`peer/trigger inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 ${
          isOpen
            ? "border-zinc-900 bg-white text-zinc-900"
            : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
        }`}
      >
        <span>
          {selected.label} {selected.standard}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`motion-safe text-zinc-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {!isOpen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-full z-20 mt-2.5 hidden whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium leading-none text-white shadow-lg peer-hover/trigger:block peer-focus-visible/trigger:block"
        >
          <span className="absolute -top-1 left-[14px] h-2 w-2 rotate-45 bg-zinc-900" />
          {disabled ? "Stop the test to change the size" : "Keyboard size"}
        </span>
      )}

      {isOpen && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Keyboard size"
          className={`absolute top-full z-40 mt-2 w-[200px] max-w-[calc(100vw-2rem)] rounded-[14px] border border-zinc-200 bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.1)] ${
            alignRight ? "right-0" : "left-0"
          }`}
        >
          {ordered.map((item, index) => {
            const isSelected = item.id === selectedId;
            const isActive = index === activeIndex;
            const startsGroup =
              index === 0 || ordered[index - 1].standard !== item.standard;

            return (
              <Fragment key={item.id}>
                {startsGroup && (
                  <li
                    role="presentation"
                    aria-hidden="true"
                    className={`mono px-2.5 pb-1 text-[10px] tracking-widest text-zinc-400 ${
                      index === 0
                        ? "pt-1.5"
                        : "mt-1 border-t border-zinc-100 pt-2.5"
                    }`}
                  >
                    {item.standard}
                  </li>
                )}
                <li
                  id={`${listId}-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-label={`${item.label} ${item.standard}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(item.id)}
                  className={`group/opt relative flex cursor-pointer items-center justify-between rounded-[10px] px-2.5 py-2 text-[12.5px] ${
                    isActive ? "bg-zinc-100" : ""
                  } ${
                    isSelected
                      ? "font-semibold text-zinc-900"
                      : "font-medium text-zinc-600"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 z-50 hidden w-[200px] -translate-y-1/2 rounded-lg bg-zinc-900 px-2.5 py-2 text-[11px] font-medium leading-snug text-white shadow-lg sm:group-hover/opt:block ${
                      alignRight ? "right-full mr-3" : "left-full ml-3"
                    }`}
                  >
                    <span
                      className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-zinc-900 ${
                        alignRight ? "-right-1" : "-left-1"
                      }`}
                    />
                    {item.hint}
                  </span>
                  {isSelected && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                      className="text-emerald-600"
                    >
                      <path
                        d="M2.5 6.5L5 9L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </li>
              </Fragment>
            );
          })}
        </ul>
      )}
    </div>
  );
}
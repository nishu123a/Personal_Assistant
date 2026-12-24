"use client";

import { useEffect } from "react";
import { useTerminalStore } from "@/store/terminal.store";

interface UseKeyboardShortcutsOptions {
  onBuy?: () => void;
  onSell?: () => void;
}

export function useKeyboardShortcuts(options?: UseKeyboardShortcutsOptions) {
  const setCommandPaletteOpen = useTerminalStore((s) => s.setCommandPaletteOpen);
  const commandPaletteOpen = useTerminalStore((s) => s.commandPaletteOpen);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      // Cmd+K or Ctrl+K: Toggle Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
        return;
      }

      // If typing in an input field, do not trigger single-key hotkeys
      if (isInputFocused) return;

      // Slash (/): Open Command Palette
      if (e.key === "/") {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      // B: Quick Buy
      if (e.key.toLowerCase() === "b" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        options?.onBuy?.();
        return;
      }

      // S: Quick Sell
      if (e.key.toLowerCase() === "s" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        options?.onSell?.();
        return;
      }

      // Escape: Close Command Palette
      if (e.key === "Escape" && commandPaletteOpen) {
        e.preventDefault();
        setCommandPaletteOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen, options]);
}


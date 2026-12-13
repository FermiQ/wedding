export interface ShortcutEventLike {
  key: string;
  code?: string;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}

/**
 * Determines whether a keyboard shortcut opens browser developer tools,
 * views page source, saves the page/media, or prints the page.
 */
export function isBlockedShortcut(e: ShortcutEventLike): boolean {
  const key = (e.key || '').toLowerCase();
  const code = e.code || '';

  // F12 (DevTools) & PrintScreen
  if (key === 'f12' || code === 'F12' || key === 'printscreen' || code === 'PrintScreen') {
    return true;
  }

  const primaryMod = e.ctrlKey || e.metaKey;
  if (!primaryMod) {
    return false;
  }

  // Ctrl+Shift+I/J/C/K/S (Windows/Linux DevTools & Inspect)
  // Cmd+Option+I/J/C/U (macOS Safari/Chrome DevTools & View Source)
  if ((e.shiftKey || e.altKey) && ['i', 'j', 'c', 'k', 's'].includes(key)) {
    return true;
  }

  // Ctrl+U / Cmd+U / Cmd+Option+U (View Source)
  if (key === 'u') {
    return true;
  }

  // Ctrl+S / Cmd+S (Save Page) & Ctrl+P / Cmd+P (Print / Save as PDF)
  if (key === 's' || key === 'p') {
    return true;
  }

  return false;
}

/**
 * Validates external or phone URLs against an explicit protocol allowlist
 * to prevent javascript:, data:, or vbscript: URL injection.
 */
export function sanitizeExternalUrl(
  rawUrl: string,
  allowedProtocols: ReadonlyArray<string> = ['https:'],
): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return '#';
  }
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (allowedProtocols.includes(parsed.protocol)) {
      return parsed.href;
    }
    return '#';
  } catch {
    return '#';
  }
}

/**
 * Installs client-side content protections:
 * - Disables right-click context menu across the app
 * - Disables image dragging, text/media copying, and long-press saving
 * - Blocks keyboard shortcuts for DevTools / Inspect, View Source, Save, and Print
 */
export function installContentProtection(): () => void {
  const blockEvent = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (isBlockedShortcut(e)) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onDragStart = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onSelectStart = (e: Event) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
      return;
    }
    e.preventDefault();
  };

  document.addEventListener('contextmenu', blockEvent, { capture: true });
  document.addEventListener('keydown', onKeyDown, { capture: true });
  document.addEventListener('dragstart', onDragStart, { capture: true });
  document.addEventListener('copy', blockEvent, { capture: true });
  document.addEventListener('cut', blockEvent, { capture: true });
  document.addEventListener('selectstart', onSelectStart, { capture: true });

  return () => {
    document.removeEventListener('contextmenu', blockEvent, { capture: true });
    document.removeEventListener('keydown', onKeyDown, { capture: true });
    document.removeEventListener('dragstart', onDragStart, { capture: true });
    document.removeEventListener('copy', blockEvent, { capture: true });
    document.removeEventListener('cut', blockEvent, { capture: true });
    document.removeEventListener('selectstart', onSelectStart, { capture: true });
  };
}

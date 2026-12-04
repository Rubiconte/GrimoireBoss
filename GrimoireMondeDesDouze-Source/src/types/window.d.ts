export {};

declare global {
  interface Window {
    /** Exposed by electron/preload.cjs in the desktop app only. */
    grimoireWindow?: {
      close: () => void;
    };
  }
}

export {};

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer?: Record<string, any>[];
  }
}

// Type declarations for video file imports
declare module "*.mp4" {
  const src: string;
  export default src;
}

declare module "*.webm" {
  const src: string;
  export default src;
}

declare module "*.ogg" {
  const src: string;
  export default src;
}

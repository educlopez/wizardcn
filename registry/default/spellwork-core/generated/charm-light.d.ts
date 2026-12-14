export function spark(
  host: HTMLElement | null | undefined,
  scene: string,
  options?: {
    tone?: string;
    fraction?: number;
    reverse?: boolean;
    origin?: { x: number; y: number };
    count?: number;
    baseline?: number;
  },
): void;

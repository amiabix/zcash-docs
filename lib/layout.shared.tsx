import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Image
            src="/brand/wordmark.png"
            alt="Zypherpunk"
            width={112}
            height={21}
            className="dark:invert"
            priority
          />
          <span className="zp-mark bg-zp-yellow text-[0.65rem] font-semibold uppercase tracking-widest">
            Docs
          </span>
        </>
      ),
    },
  };
}

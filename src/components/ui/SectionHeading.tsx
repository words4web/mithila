import type { SectionHeadingProps } from '@/types/ui';

export function SectionHeading({
  eyebrow,
  title,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div className={`${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      <div
        className={`inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        {isCenter && (
          <span className="flex items-center gap-1.5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent" />
            <span className="text-xs text-accent">✦</span>
          </span>
        )}
        <span>{eyebrow}</span>
        <span className="flex items-center gap-1.5">
          <span className="text-xs text-accent">✦</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent" />
        </span>
      </div>
      <h2 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

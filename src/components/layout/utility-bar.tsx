import { SITE } from '@/content/site';

export function UtilityBar() {
  return (
    <div className="ink-band relative z-[60] text-paper">
      <div className="container-x flex h-9 items-center justify-between gap-4 text-[0.8rem] sm:text-[0.85rem]">
        <p className="flex min-w-0 items-center gap-2 truncate font-sans">
          <span className="hidden sm:inline">The field manual for</span>
          <span className="font-bold">Aide</span>
          <span aria-hidden className="text-paper/40">·</span>
          <span className="font-bold">Bro</span>
          <span aria-hidden className="text-paper/40">·</span>
          <span className="font-bold">OMIX Websites</span>
        </p>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <a
            href={SITE.statusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 font-bold text-paper/90 transition-colors hover:text-sun"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-leaf ring-2 ring-paper/20" />
            </span>
            <span className="hidden sm:inline">All systems normal</span>
            <span className="sm:hidden">Status</span>
          </a>
          <span className="hidden h-3.5 w-px bg-paper/25 sm:block" aria-hidden />
          <a
            href={`https://wa.me/${SITE.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-paper/85 transition-colors hover:text-sun sm:flex"
          >
            Replies within 24h
          </a>
        </div>
      </div>
    </div>
  );
}

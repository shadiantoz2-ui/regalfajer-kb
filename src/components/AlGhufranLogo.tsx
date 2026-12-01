import { cn } from "@/lib/utils";

export const MOSQUE_LOGO_SRC = "/assets/aistudio/5793886311256101501_121_4383d456.jpg";

export function AlGhufranLogo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-full select-none",
        compact ? "size-20" : "size-32 md:size-40",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_26%,transparent)_0%,transparent_72%)]"
      />
      <img
        src={MOSQUE_LOGO_SRC}
        alt="شعار مسجد الكبير"
        referrerPolicy="no-referrer"
        draggable={false}
        className="relative size-full scale-[1.04] rounded-full object-cover [mask-image:radial-gradient(circle,black_45%,rgba(0,0,0,0.55)_64%,transparent_85%)] drop-shadow-[0_6px_22px_color-mix(in_oklab,var(--primary)_42%,transparent)]"
      />
    </div>
  );
}

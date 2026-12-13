import { m } from "motion/react";
import associationLogo from "../assets/association-logo.png";
import facultyLogo from "../assets/faculty-logo.jpg";
import { identity } from "../config/identity";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-xl pt-[env(safe-area-inset-top)]">
      <m.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-6"
      >
        {/* Primary mark: association. Secondary: faculty, visually subordinate but fully legible. */}
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="logo-plate flex size-12 items-center justify-center p-1 sm:size-14">
            <img
              src={associationLogo}
              alt="لوگوی انجمن علمی کامپیوتر"
              width={720}
              height={698}
              className="size-full object-contain"
            />
          </span>
          <span aria-hidden="true" className="h-7 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <span className="logo-plate flex size-10 items-center justify-center p-0.5 !rounded-xl sm:size-11">
            <img
              src={facultyLogo}
              alt="لوگوی دانشکده فنی امام محمد باقر (ع) ساری"
              width={200}
              height={200}
              className="size-full object-contain"
            />
          </span>
        </div>

        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[0.95rem] font-bold text-white sm:text-base">{identity.association.fa}</p>
          <p className="latin truncate text-right text-[0.68rem] font-medium tracking-wide text-mute sm:text-xs">
            CS Scientific Association
          </p>
        </div>

        <a
          href="#links"
          className="hidden shrink-0 rounded-full border border-line min-[430px]:inline-flex bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-cyan/50 hover:bg-white/10 active:scale-95 sm:text-sm"
        >
          ارتباط با ما
        </a>
      </m.div>
    </header>
  );
}

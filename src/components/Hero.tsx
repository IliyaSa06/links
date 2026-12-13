import { m, type Variants } from "motion/react";
import { ChevronDown } from "lucide-react";
import associationLogo from "../assets/association-logo.png";
import { identity } from "../config/identity";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
      <m.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <m.div variants={item} className="relative mb-7">
          <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-accent/25 blur-3xl" />
          <div className="logo-plate relative flex size-36 items-center justify-center p-3 sm:size-44 !rounded-[1.75rem]">
            <img
              src={associationLogo}
              alt="لوگوی رسمی انجمن علمی کامپیوتر"
              width={720}
              height={698}
              fetchPriority="high"
              className="size-full object-contain"
            />
          </div>
        </m.div>

        <m.p
          variants={item}
          className="latin mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cyan sm:text-xs"
        >
          <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px_rgb(34_211_238/0.7)]" />
          Est. at NUS · Sari
        </m.p>

        <m.h1
          id="hero-title"
          variants={item}
          className="text-gradient text-[2.15rem] min-[390px]:text-[2.6rem] font-extrabold leading-[1.2] sm:text-6xl"
        >
          {identity.association.fa}
        </m.h1>

        <m.p variants={item} className="latin mt-2 text-sm font-medium tracking-wide text-mute sm:text-lg">
          {identity.association.en}
        </m.p>

        <m.div variants={item} className="mt-6 space-y-1">
          <p className="text-base font-semibold text-white sm:text-xl">{identity.university.fa}</p>
          <p className="text-sm text-mute sm:text-base">{identity.faculty.fa}</p>
        </m.div>

        <m.div variants={item} aria-hidden="true" className="my-8 h-px w-40 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

        <m.p
          variants={item}
          className="latin text-2xl font-semibold leading-snug tracking-tight text-white sm:text-4xl"
        >
          Building Ideas.
          <br />
          <span className="bg-gradient-to-r from-accent to-cyan bg-clip-text text-transparent">
            Engineering the Future.
          </span>
        </m.p>
        <m.p variants={item} className="mt-3 text-sm text-mute sm:text-base">
          {identity.taglineFa}
        </m.p>

        <m.a
          variants={item}
          href="#links"
          aria-label="رفتن به بخش شبکه‌های اجتماعی"
          whileTap={{ scale: 0.94 }}
          className="mt-9 inline-flex size-11 items-center justify-center rounded-full border border-line bg-white/5 text-white transition hover:border-cyan/50 hover:bg-white/10"
        >
          <ChevronDown className="size-5 motion-safe:animate-bounce" aria-hidden="true" />
        </m.a>
      </m.div>
    </section>
  );
}

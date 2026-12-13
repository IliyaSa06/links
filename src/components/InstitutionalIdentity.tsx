import { m } from "motion/react";
import facultyLogo from "../assets/faculty-logo.jpg";
import universityLogo from "../assets/university-logo.png";
import { identity } from "../config/identity";

export default function InstitutionalIdentity() {
  return (
    <section aria-labelledby="affil-title" className="px-4 pb-16 sm:px-6 sm:pb-24">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass mx-auto max-w-xl rounded-3xl p-6 text-center sm:p-8"
      >
        <p className="latin text-xs font-medium uppercase tracking-[0.2em] text-cyan">Affiliation</p>
        <h2 id="affil-title" className="mt-1 text-xl font-bold text-white sm:text-2xl">
          وابسته به
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-24 items-center justify-center sm:h-28">
              <img
                src={universityLogo}
                alt="لوگوی دانشگاه ملی مهارت"
                width={420}
                height={491}
                loading="lazy"
                className="h-full w-auto object-contain"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{identity.university.fa}</p>
              <p className="latin mt-0.5 text-[0.7rem] leading-snug text-mute">{identity.university.en}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="logo-plate flex size-24 items-center justify-center p-1.5 sm:size-28 !rounded-2xl">
              <img
                src={facultyLogo}
                alt="لوگوی دانشکده فنی امام محمد باقر (ع) ساری"
                width={200}
                height={200}
                loading="lazy"
                className="size-full object-contain"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{identity.faculty.fa}</p>
              <p className="latin mt-0.5 text-[0.7rem] leading-snug text-mute">{identity.faculty.en}</p>
            </div>
          </div>
        </div>
      </m.div>
    </section>
  );
}

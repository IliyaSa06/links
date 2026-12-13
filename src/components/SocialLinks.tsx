import { m } from "motion/react";
import { socialLinks } from "../config/socialLinks";
import SocialCard from "./SocialCard";

export default function SocialLinks() {
  return (
    <section id="links" aria-labelledby="links-title" className="scroll-mt-20 px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-xl">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-center"
        >
          <p className="latin text-xs font-medium uppercase tracking-[0.2em] text-cyan">Connect</p>
          <h2 id="links-title" className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            با ما در ارتباط باشید
          </h2>
        </m.div>

        <m.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="flex flex-col gap-3.5"
        >
          {socialLinks.map((link) => (
            <li key={link.id} className="contents">
              <SocialCard link={link} />
            </li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}

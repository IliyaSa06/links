import { identity } from "../config/identity";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center sm:px-6">
      <p className="text-sm font-semibold text-white">{identity.association.fa}</p>
      <p className="mt-1 text-xs text-mute">
        {identity.faculty.fa} · {identity.university.fa}
      </p>
      <p className="latin mt-3 text-[0.7rem] text-mute/70">
        © {year} {identity.association.en}. All rights reserved.
      </p>
    </footer>
  );
}

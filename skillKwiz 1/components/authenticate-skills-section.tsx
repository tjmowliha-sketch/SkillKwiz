import Image from "next/image";

const photos = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Professional working in a focused workspace",
    className: "sm:translate-y-8",
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional using technology at work",
    className: "sm:-translate-y-8",
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="overflow-hidden py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="grid grid-cols-2 items-center gap-4 sm:gap-6">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`group overflow-hidden rounded-[2rem] bg-blue-50 shadow-[0_20px_50px_-30px_rgba(16,60,112,0.5)] ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={350}
                height={521}
                sizes="(max-width: 640px) 44vw, (max-width: 1024px) 34vw, 260px"
                className="h-[270px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[390px]"
              />
            </div>
          ))}
        </div>

        <div className="lg:py-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#ed4764]">
            Skills you can trust
          </p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#103c70] sm:text-4xl">
            Authenticate skills.
            <br className="hidden sm:block" /> Simplify hiring.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            SkillKwiz helps professionals demonstrate what they know and helps
            employers make decisions with confidence. Secure assessments and
            clear reports bring relevant skills into focus—without relying on
            lengthy technical interviews alone.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-[#f5f9ff] p-4">
              <p className="font-bold text-[#103c70]">For employers</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Compare role-relevant skills and make informed hiring choices.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-[#f5f9ff] p-4">
              <p className="font-bold text-[#103c70]">For professionals</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Show your strengths with verified assessment results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

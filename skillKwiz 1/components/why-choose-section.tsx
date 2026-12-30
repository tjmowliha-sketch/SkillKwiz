import Image from "next/image";
import Link from "next/link";

const benefits = [
  {
    title: "A broad skill library",
    description:
      "Explore technical, professional and soft-skill assessments for a more complete view of candidates.",
    image: "/images/homepage/books.gif",
    alt: "Animated books representing a library of skill assessments",
  },
  {
    title: "Secure by design",
    description:
      "A controlled assessment experience helps protect the integrity of every result.",
    image: "/images/homepage/guard.gif",
    alt: "Animated shield representing secure assessments",
  },
  {
    title: "Flexible for your team",
    description:
      "Choose an approach that fits your hiring needs today and can grow with your organization.",
    image: "/images/homepage/dollar.gif",
    alt: "Animated coin representing flexible pricing",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b3769] py-16 text-white sm:py-20">
      <Image
        src="/images/homepage/why_choose_banner_2.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#082c55]/95 via-[#0b3769]/90 to-[#0752a0]/80" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#f6c648]">
            The SkillKwiz difference
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Why choose SkillKwiz?
          </h2>
          <p className="mt-4 leading-7 text-blue-50/85">
            Make skills-based hiring more consistent, more transparent and
            easier to scale.
          </p>
        </div>

        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-3xl border border-white/15 bg-white p-6 text-center text-slate-700 shadow-xl shadow-[#05203d]/15 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:p-8"
            >
              <div className="mx-auto grid h-20 w-20 place-items-center overflow-hidden rounded-2xl bg-[#eaf4ff]">
                <Image
                  src={benefit.image}
                  alt={benefit.alt}
                  width={72}
                  height={72}
                  unoptimized
                  className="h-16 w-16 object-contain"
                />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#103c70]">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold">Build a stronger talent team.</h3>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-blue-50/85">
            Explore a more practical way to validate skills and move forward
            with clarity.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#f6c648] px-7 py-3.5 font-bold text-[#103c70] transition hover:-translate-y-0.5 hover:bg-[#ffda74]"
          >
            Discover our services
          </Link>
        </div>
      </div>
    </section>
  );
}

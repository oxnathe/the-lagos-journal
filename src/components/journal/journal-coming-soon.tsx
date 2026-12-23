import Image from "next/image";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const paragraphs = [
  "Welcome to this edition of our Real Estate Journal Magazine, a publication dedicated to exploring the opportunities, developments, challenges, and emerging trends shaping the real estate industry in Lagos State.",

  "Lagos remains one of Africa's most dynamic commercial and property investment destinations. From the rapidly developing corridors of Lekki, Ajah, Ibeju-Lekki, Epe, and Ikorodu to the established property markets of Victoria Island, Ikoyi, Ikeja, and Lagos Island, the city's real estate landscape continues to evolve with remarkable opportunities for investors, developers, homeowners, and industry professionals.",

  "As the population grows and urban development expands, the demand for quality housing, commercial spaces, infrastructure, and sustainable communities continues to increase. However, the industry also faces important issues, including affordability, land documentation, property fraud, infrastructure deficits, and the need for greater transparency and professionalism.",

  "Our vision with this publication goes beyond reporting property developments. We seek to educate, inform, connect, and empower readers with credible insights that will help them make informed real estate decisions. Through industry interviews, expert opinions, market reports, investment features, property showcases, and development stories, we aim to provide a reliable platform for meaningful conversations about the future of real estate in Lagos.",

  "We believe that real estate is more than buying, selling, or owning property. It is about building communities, creating wealth, providing opportunities, and contributing to the economic growth of our society.",

  "As publishers, we are committed to promoting professionalism, integrity, innovation, and responsible investment practices within the industry. We also recognise the contributions of property developers, realtors, architects, surveyors, investors, government institutions, and other stakeholders whose efforts continue to shape the Lagos property market.",

  "I invite you to explore this edition, discover new opportunities, gain valuable knowledge, and become part of the conversation driving the future of real estate in Lagos.",

  "Together, let us inform, inspire, connect, and build a stronger real estate industry.",

  "Thank you for being part of our journey.",
];

const leadership = [
  {
    name: "Emmanuel Gwachie Onwuka",
    role: "Editor-in-Chief",
    image: "/images/journal/ceo.jpeg",
    imageAlt: "Emmanuel Gwachie Onwuka",
  },
  {
    name: "Precious Onyinyechi Ndukwe",
    role: "Publisher",
    image: "/images/journal/coo.png",
    imageAlt: "Precious Onyinyechi Ndukwe",
  },
];

export default function JournalComingSoon() {
  return (
    <>
      <SiteHeader />

      <main className="bg-[#F7F4EE] text-[#17232D]">
        <section className="relative overflow-hidden bg-[#17232D] px-6 py-20 text-center text-white sm:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-[#D8B982]">
              Real Estate Journal Magazine
            </p>

            <h1 className="font-editorial text-4xl leading-tight tracking-[-0.035em] sm:text-5xl md:text-7xl">
              Shaping the Future
              <span className="block italic text-[#D8B982]">
                of Real Estate in Lagos
              </span>
            </h1>

            <div className="mx-auto mt-8 h-px w-20 bg-[#D8B982]" />

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              A message from the Publisher on the opportunities, responsibility,
              and future of the Lagos real estate industry.
            </p>
          </div>
        </section>

        <section className="px-6 py-16 sm:py-20">
          <article className="mx-auto max-w-3xl">
            <div className="mb-10 border-b border-[#D8B982]/70 pb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9B7846]">
                Publisher&apos;s Note
              </p>
              <h2 className="mt-4 font-editorial text-3xl leading-tight sm:text-4xl">
                Building a stronger real estate industry
              </h2>
            </div>

            <div className="space-y-6 text-[15px] leading-8 text-[#42484D] sm:text-base sm:leading-9">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 border-l-2 border-[#D8B982] py-2 pl-6">
              <p className="font-editorial text-xl italic leading-relaxed text-[#17232D] sm:text-2xl">
                Together, let us inform, inspire, connect, and build a stronger
                real estate industry.
              </p>
            </div>

            <div className="mt-12 border-t border-[#D8B982]/70 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9B7846]">
                Warm regards,
              </p>
              <p className="mt-3 font-editorial text-2xl text-[#17232D]">
                The Publisher
              </p>
              <p className="mt-1 text-sm font-medium text-[#59616A]">
                Real Estate Journal Magazine
              </p>
              <p className="mt-2 text-sm italic text-[#9B7846]">
                Your Trusted Voice in Lagos Real Estate
              </p>
            </div>
          </article>
        </section>

        <section className="bg-white px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9B7846]">
                The Editorial Leadership
              </p>
              <h2 className="mt-3 font-editorial text-3xl text-[#17232D] sm:text-4xl">
                The People Behind the Publication
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#687078]">
                Dedicated to informing, connecting, and advancing the Lagos
                real estate conversation.
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
              {leadership.map((person) => (
                <div key={person.name} className="mx-auto w-full max-w-sm">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E4DA]">
                    <Image
                      src={person.image}
                      alt={person.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>

                  <div className="border-b border-[#D8B982] px-2 py-5 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7846]">
                      {person.role}
                    </p>
                    <h3 className="mt-2 font-editorial text-xl leading-snug text-[#17232D] sm:text-2xl">
                      {person.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#17232D] px-6 py-14 text-center text-white">
          <p className="font-editorial text-2xl italic text-[#D8B982] sm:text-3xl">
            Your Trusted Voice in Lagos Real Estate
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-white/65">
            Real Estate Journal Magazine
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

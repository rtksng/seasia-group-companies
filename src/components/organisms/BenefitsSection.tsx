// components/BenefitsSection.tsx

import Image from "next/image";

const benefits = [
  {
    id: "01",
    title: "Quickly launch your own independent business",
    desc: "Start strong with a proven playbook and specialized execution.",
  },
  {
    id: "02",
    title: "Faster project completion guaranteed",
    desc: "Reliable delivery with clear milestones and predictable outcomes.",
  },
  {
    id: "03",
    title: "Earn maximum benefits for every project",
    desc: "Transparent models designed to align incentives and reward growth.",
  },
  {
    id: "04",
    title: "Design your business plan & unravel new opportunities",
    desc: "Co-create a roadmap that fits your goals and market.",
  },
  {
    id: "05",
    title: "Improve brand visibility & minimize risk factors",
    desc: "Build credibility with a strong partner brand and shared risk.",
  },
  {
    id: "06",
    title: "Leverage our technical expertise and digital leadership",
    desc: "Access specialized grids and AI-powered capabilities.",
  },
  {
    id: "07",
    title: "Gain exploding ROI",
    desc: "Predictable delivery and aligned incentives drive long-term value.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-[#F8FAFA] py-24 xl:py-32 2xl:py-40 relative">

      <div className="pointer-events-none absolute -left-[400px]  h-[805px] w-[805px] rounded-full bg-[rgba(71,159,165,0.23)] blur-[207px]" />

      <div className="container mx-auto grid items-start gap-32 lg:grid-cols-2">
        {/* Left Side */}
        <div className="space-y-8">
          <div className="space-y-4">
            <p className=" text-sm font-bold uppercase tracking-[0.02em] leading-[100%] text-[#479FA5]">
              Why Partner With Us
            </p>

            <h2 className=" text-[32px] md:text-[40px] lg:text-[46px] font-bold leading-[110%] text-[#1E1E2D]">
              Benefits of Partnering with{" "}
              <span className="text-[#479FA5]">
                Seasia Group
              </span>
            </h2>


            <p className="max-w-xl text-lg font-medium leading-[160%] text-[#666666]">
              Partner with us to unlock faster growth,
              predictable delivery, and long-term value
              backed by specialized grids and a unified
              ecosystem.
            </p>

            <div className="my-3 h-1 w-60 rounded-full bg-teal-500" />
          </div>

          <div className="relative h-96 overflow-hidden rounded-tr-[100px] grayscale">
            <Image
              src="/PartnerBenifits.jpg"
              alt="Team meeting"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Side */}
        <div >
          {benefits.map((item) => (
            <div
              key={item.id}
              className="border-b border-[#E5E7EB] py-6 last:border-0"
            >
              <div className="flex gap-4">
                <span className="min-w-[70px] text-[48px] font-extrabold leading-[100%] text-[#479FA5]">
                  {item.id}
                </span>
                <div>
                  <h3 className="mb-2 text-[20px] font-bold leading-[100%] text-[#1E1E2D]">
                    {item.title}
                  </h3>

                  <p className="text-sm font-normal leading-[100%] text-[#666666]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
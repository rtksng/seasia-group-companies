// components/PartnerHero.tsx
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const stats = [
    {
        value: "50+",
        label: "Global Partners",
    },
    {
        value: "3",
        label: "Specialized Grids",
    },
    {
        value: "CMMI Level 5",
        label: "Certified Quality",
    },
    {
        value: "98%",
        label: "Partner Retention",
    },
];

export default function PartnerHero() {
    return (
        <section className="relative bg-white">



            <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="relative z-10 text-center px-4 space-y-2.5 backdrop-blur-sm">
                    <p className="text-[#479FA5] uppercase font-bold text-[16px] leading-[100%] tracking-[0.02em] text-center">
                        Partner with Seasia
                    </p>

                    <h1 className="text-[42px] md:text-[54px] lg:text-[66px] font-normal leading-[100%] tracking-[-0.01em] text-[#333333]">
                        Making Business Success{" "}
                        <span className="font-extrabold text-teal-600">
                            Possible
                        </span>
                    </h1>

                    <p className="font-medium text-xl md:text-[24px] leading-[100%] tracking-[0] text-[#333333]">
                        But Together We Can Make It
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 pt-5">


                        <Link
                            href="/contact"
                            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#479FA5] px-6 py-3.5 text-white transition-all hover:bg-[#3f8f94]"
                        >
                            <span className="text-base font-semibold leading-none">
                                Connect for Partnership
                            </span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>

                        <Link
                            href="/partner-benefits"
                            className="inline-flex h-12 w-[195px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-[#479FA5] px-6 py-3.5 text-base font-medium text-[#479FA5] transition-all hover:bg-[#479FA5]/5"
                        >
                            See Partner Benefits
                        </Link>
                    </div>



                </div>
            </div>


            {/* Stats Section */}
            <div className="relative z-20 -mt-16 w-full  bg-white/10
      backdrop-blur-xs
      shadow-[0_8px_40px_rgba(20,184,166,0.15)]">
                <div
                    className="
      w-full
      border border-white/30
     
    "
                >
                    <div className="grid grid-cols-1 md:grid-cols-4 container mx-auto">
                        {stats.map((item, index) => (
                            <div
                                key={item.label}
                                className="relative flex flex-col items-center justify-center py-16 space-y-2 text-center"
                            >
                                {index !== stats.length - 1 && (
                                    <div className="absolute right-0 top-1/2 hidden h-20 -translate-y-1/2 border-r border-[#479FA5]/30 md:block" />
                                )}

                                <h3 className="text-[36px] md:text-[40px] font-semibold leading-[100%] text-[#479FA5]">
                                    {item.value}
                                </h3>

                                <p className="text-[18px] md:text-[22px] font-normal leading-[100%] text-black">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 z-0 h-[40vh] w-full">
                <Image
                    src="/BackgroundAnimation.png"
                    alt="Background Animation"
                    fill
                    className="object-contain object-left-bottom"
                    priority
                />
            </div>
        </section>
    );
}
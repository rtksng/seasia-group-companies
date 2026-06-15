import Image from "next/image";
import Link from "next/link";

interface PartnerCardProps {
    logo: string;
    logoAlt: string;
    title: string;
    subtitle?: string;
    leftTag: string;
    rightTag: string;
    websiteUrl: string;
}

export default function PartnerCard({
    logo,
    logoAlt,
    title,
    subtitle,
    leftTag,
    rightTag,
    websiteUrl,
}: PartnerCardProps) {
    return (
        <div className="flex flex-col items-center justify-center  ">
            <div className="flex h-[72px]  w-[226px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#108461] to-[#1C63B4] shadow-[0_8px_24px_0_rgba(16,132,97,0.25)]">
                <Image
                    src={logo}
                    alt={logoAlt}
                    width={180}
                    height={40}
                    className="h-auto w-auto"
                />
            </div>
            <div className=" h-[9px] w-[9px] rounded-full bg-[#108461] relative top-2" />

            <div className="relative h-[135px] w-[226px] flex flex-col items-center justify-start">


                {/* Top Content */}
                <div className="absolute  w-[210px] top-2 ">
                    {/* Arc */}
                   <svg width="204" className="absolute inset-0" height="102" viewBox="0 0 204 102" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M203.5 0C203.5 55.7808 158.057 101 102 101C45.9431 101 0.5 55.7808 0.5 0" stroke="#B7B7B7"/>
</svg>


                    {/* Content */}
                    <div className="relative flex h-[82px] flex-col items-center justify-center">
                        <h3 className="text-center  font-bold   text-[#1E1E2D]">
                            {title}
                        </h3>

                        {subtitle && (
                            <p className="text-center text-[16px] font-normal leading-[19px] tracking-[-0.4px] text-[#1E1E2D]">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {/* Left Tag */}
                    <div className="absolute top-16 -left-1/4 flex h-5 items-center justify-center rounded-full border border-[#379086] px-2 py-0.5">
                        <span className="text-xs font-normal uppercase text-[#379086]">
                            {leftTag}
                        </span>
                    </div>

                    {/* Right Tag */}
                    <div className="absolute top-16 -right-1/4 flex h-5 items-center justify-center rounded-full border border-[#379086] px-2 py-0.5">
                        <span className="text-xs font-normal uppercase text-[#379086]">
                            {rightTag}
                        </span>
                    </div>
                </div>

                {/* Visit Website Button */}
                <Link
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute left-1/2 bottom-1 flex -translate-x-1/2  translate-y-8 cursor-pointer items-center justify-center text-nowrap rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-bold text-[#469EA4] hover:shadow-lg"
                >
                    Visit Website
                </Link>
            </div>
        </div>
    );
}
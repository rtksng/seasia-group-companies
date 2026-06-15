import PartnerCard from "@/components/molecules/PartnerCard";
import Image from "next/image";

export default function PartnerNetwork() {
  return (
    <>
      {/* 2XL and Above (Current Design) */}
      <div className="flex items-center justify-center max-[1000px]:w-full max-[1000px]:px-4 max-[1000px]:py-8 max-[420px]:px-0">
        <div className="flex flex-col space-y-7 items-center justify-center max-[1000px]:w-full max-[1000px]:space-y-6">
          <div className="text-center max-[1000px]:max-w-[360px]">
            <h4 className="text-2xl font-bold text-center max-[1000px]:text-[22px]">
              {" "}
              The Three Layer Ecosystem
            </h4>
            <p className="max-[1000px]:text-sm">
              ( Powered by specialized NODES and execution PODS )
            </p>
          </div>

          <div className="flex relative flex-col gap-y-8 items-center justify-between max-[1000px]:w-full max-[1000px]:max-w-[760px] max-[1000px]:gap-y-6 max-[420px]:scale-[0.94] max-[420px]:origin-top">
            <PartnerCard
              logo="/logos/MoogleLogo.svg"
              logoAlt="Intelligence Grid Logo"
              title="Intelligence Grid"
              subtitle="(Hybrid)"
              leftTag="Nodes"
              rightTag="Pods"
              websiteUrl="https://www.mooglelabs.com/"
            />

            <div className="pointer-events-none absolute top-10 right-10 z-[100] h-[190px] w-[250px] rotate-[0deg] overflow-hidden max-[1000px]:right-5 max-[1000px]:h-[150px] max-[1000px]:w-[190px] max-[760px]:right-auto max-[760px]:left-1/2 max-[760px]:top-[142px] max-[760px]:h-[118px] max-[760px]:w-[154px] max-[760px]:translate-x-[10px] max-[760px]:opacity-70">
              <Image
                src="/RightArrow.svg"
                alt=""
                aria-hidden="true"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="pointer-events-none absolute top-10 left-10 rotate-[0deg] z-[100] h-[190px] w-[250px] overflow-hidden max-[1000px]:left-5 max-[1000px]:h-[150px] max-[1000px]:w-[190px] max-[760px]:left-1/2 max-[760px]:top-[142px] max-[760px]:h-[118px] max-[760px]:w-[154px] max-[760px]:-translate-x-[154px] max-[760px]:opacity-70">
              <Image
                src="/LeftArrow.svg"
                alt=""
                aria-hidden="true"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="flex items-start justify-between gap-4 max-[1000px]:w-full max-[1000px]:justify-center max-[1000px]:gap-2 max-[760px]:flex-col max-[760px]:items-center max-[760px]:gap-5">
              <PartnerCard
                logo="/logos/SeasiaLogo.svg"
                logoAlt="Seasia Logo"
                title="Engineering Grid"
                subtitle="(Hybrid)"
                leftTag="Nodes"
                rightTag="Pods"
                websiteUrl="https://www.seasiainfotech.com/"
              />

              {/* Connector */}
              <div className="pointer-events-none relative z-[100] h-[66px] w-[266px] max-[1000px]:w-[180px] max-[760px]:h-[82px] max-[760px]:w-px max-[760px]:bg-[#B7B7B7]">
                <Image
                  src="/BottomArrow.svg"
                  alt=""
                  aria-hidden="true"
                  fill
                  className="object-contain max-[760px]:hidden"
                  priority
                />
              </div>

              <PartnerCard
                logo="/logos/BugraptorsLogo.svg"
                logoAlt="Bugraptors Logo"
                title="Quality Assurance Grid"
                subtitle="(Hybrid)"
                leftTag="Nodes"
                rightTag="Pods"
                websiteUrl="https://www.bugraptors.com/"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

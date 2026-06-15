// components/UnifiedFutureHero.tsx
import UnifiedFutureAurora from "./UnifiedFutureAurora";
import PartnerNetwork from "./PartnerNetwork";

export default function UnifiedFutureHero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-white max-[1000px]:min-h-0">

      <UnifiedFutureAurora />

      {/* Content */}
      <div className="container  relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] items-center justify-between max-[1000px]:min-h-0 max-[1000px]:px-4 max-[1000px]:py-12">
        <div className="flex h-full items-center justify-between w-full max-[1000px]:h-auto max-[1000px]:flex-col max-[1000px]:justify-start max-[1000px]:gap-10">

          {/* Left Content */}
          <div className="max-w-4xl space-y-2 md:space-y-2.5 backdrop-blur-xs max-[1000px]:max-w-2xl max-[1000px]:text-center">
            <h2 className="text-[28px] sm:text-[36px] xl:text-[44px] text-[50px] 2xl:text-[56px] font-normal leading-none tracking-[-0.01em] text-[#333333]">
              Three Specialized Grids.
            </h2>

            <h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[60px] 2xl:text-[66px] font-bold leading-none tracking-[-0.01em]">
              <span className="text-[#2C2C2C]">One</span>{" "}
              <span className="text-[#469EA4]">Unified Future.</span>
            </h1>

            <p className="max-w-xl text-[16px] sm:text-[18px] md:text-[20px]  2xl:text-[24px] font-medium leading-[24px] sm:leading-[28px] lg:leading-[32px] 2xl:leading-[34px] tracking-normal text-[#333333]">
              End-to-end AI-powered software engineering with intelligence,
              reliability, and scalability.
            </p>
          </div>

          <PartnerNetwork />

        </div>
      </div>


      {/* <div className="absolute bottom-0 left-0 z-0 h-[40vh] w-full">
        <Image
          src="/BackgroundAnimation.png"
          alt="Background Animation"
          fill
          className="object-contain object-left-bottom"
          priority
        />
      </div> */}

      {/* <div className="absolute bottom-0 left-0 z-0 h-[40vh] w-full">
        <Image
          src="/BackgroundAnimation.png"
          alt="Background Animation"
          fill
          className="object-contain object-left-bottom"
          priority
        />
      </div> */}
    </section>
  );
}

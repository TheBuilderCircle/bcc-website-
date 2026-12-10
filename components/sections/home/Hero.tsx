import Image from "next/image";
import HighlightedWord from "@/components/ui/HighlightedWord";
import BlurredBlob from "@/components/ui/BlurredBlob";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <div className="relative mx-2 overflow-hidden rounded-panel bg-ink">
      <div className="absolute inset-[14px] overflow-hidden opacity-30">
        <Image
          src="/community/ayahq-lisk-panel-session.jpg"
          alt=""
          fill
          sizes="100vw"
          preload
          className="object-cover object-[48.585%_14.043%]"
        />
      </div>
      <BlurredBlob
        src="/svg/decorative/blob-1.svg"
        className="-left-[120px] -top-[160px] h-[520px] w-[620px] -rotate-12"
      />
      <BlurredBlob
        src="/svg/decorative/blob-2.svg"
        className="-right-[160px] -top-[120px] h-[560px] w-[660px] rotate-12"
      />

      <div className="relative flex flex-col items-center gap-[52px] px-6 pt-[300px] pb-24 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-col items-center">
            <span className="whitespace-nowrap font-space-grotesk text-hero font-medium text-white">
              Powering <HighlightedWord tone="blue">Africa&rsquo;s</HighlightedWord>
            </span>
            <span className="whitespace-nowrap font-playfair text-hero italic text-muted-serif">
              Blockchain <HighlightedWord tone="purple">Innovation.</HighlightedWord>
            </span>
          </div>
          <p className="max-w-[454px] font-body text-base text-muted">
            Connecting the builders, capital and talent shaping Africa&rsquo;s blockchain future.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button href="/partners" variant="outline-dark" className="w-[197px]">
            Partner with us
          </Button>
          <Button href="/register" variant="primary" className="w-[195px]">
            Register
          </Button>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-space-grotesk text-xl font-medium leading-tight text-white sm:text-2xl md:text-3xl lg:text-hero">
            11 December 2026
            <span className="hidden sm:inline">&nbsp;</span>
            <span className="block sm:inline">
              <HighlightedWord tone="blue">
                <a
                  href="https://maps.app.goo.gl/AkwNTJ3FVbYZuWQB8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex cursor-pointer items-center gap-2 underline decoration-white/40 decoration-1 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-white focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                  aria-label="View Ghana Shippers Authority on Google Maps (opens in a new tab)"
                >
                  📍 Ghana Shippers Authority, Accra Ghana
                  <span
                    aria-hidden
                    className="text-[0.7em] leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    &#8599;
                  </span>
                </a>
              </HighlightedWord>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

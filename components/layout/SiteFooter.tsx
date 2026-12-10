/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerColumns, anchorHref, type NavItem } from "@/lib/content";
import { operator } from "@/lib/legal";
import SocialIcon, { isSocialName } from "@/components/ui/SocialIcon";
import NewsletterSignup from "@/components/layout/NewsletterSignup";

function FooterLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const href = item.anchor ? anchorHref(item.anchor, pathname) : item.href!;
  return (
    <Link
      href={href}
      className="whitespace-nowrap px-2.5 py-2.5 font-body text-base font-medium text-muted-footer hover:text-accent"
    >
      {item.label}
    </Link>
  );
}

/** A social network link shown as its logo. The label stays as the accessible name. */
function SocialLink({
  item,
  className,
  iconClass,
}: {
  item: { label: string; href: string };
  className: string;
  iconClass: string;
}) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.label} (opens in a new tab)`}
      title={item.label}
      className={`flex items-center justify-center rounded-pill text-muted-footer transition-colors hover:bg-white/10 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${className}`}
    >
      {isSocialName(item.label) ? <SocialIcon name={item.label} className={iconClass} /> : item.label}
    </a>
  );
}

export default function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className="bg-ink px-6 pt-[50.5px] pb-10 md:px-25 xl:px-42.5">
      <div className="mx-auto flex max-w-[1173px] flex-wrap items-start justify-between gap-x-[90px] gap-y-10">
        <div className="flex w-[237px] flex-col items-start gap-[26px]">
          <img src="/svg/decorative/logo.svg" alt="BCCG" className="h-[38.919px] w-[84px]" />
          <p className="font-body text-base font-medium text-muted-footer">
            © 2026 Blockchain &amp; Crypto Conference Ghana. All rights reserved.
          </p>
          <a
            href={`mailto:${operator.email}`}
            className="font-body text-base font-medium text-muted-footer hover:text-accent"
          >
            {operator.email}
          </a>
        </div>

        <div className="flex flex-col items-start">
          <div className="whitespace-nowrap px-2.5 py-2.5 font-space-grotesk text-base font-bold text-white">
            Navigation
          </div>
          <div className="grid grid-flow-col grid-rows-5 items-start gap-x-8">
            {footerColumns.navigation.map((item) => (
              <FooterLink key={item.label} item={item} pathname={pathname} />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start">
          <div className="whitespace-nowrap px-2.5 py-2.5 font-space-grotesk text-base font-bold text-white">
            Connect
          </div>
          <div className="flex items-center gap-1">
            {footerColumns.connect.map((item) => (
              <SocialLink key={item.label} item={item} className="h-10 w-10" iconClass="h-5 w-5" />
            ))}
          </div>
        </div>

        <div className="w-[596px] max-w-full">
          <NewsletterSignup variant="footer" />
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1112px] flex-col gap-5">
        <div className="h-px w-full bg-hairline-footer" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="whitespace-nowrap font-familjen text-base font-medium text-muted-footer">
              ©2026
            </span>
            <span className="whitespace-nowrap font-familjen text-base font-medium text-muted-footer">
              All Rights Reserved
            </span>
            <Link
              href="/terms"
              className="whitespace-nowrap font-familjen text-base font-medium text-muted-footer hover:text-accent"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className="whitespace-nowrap font-familjen text-base font-medium text-muted-footer hover:text-accent"
            >
              Privacy Policy
            </Link>
          </div>
          <div className="flex items-center gap-1">
            {footerColumns.connect.map((item) => (
              <SocialLink key={item.label} item={item} className="h-9 w-9" iconClass="h-[18px] w-[18px]" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

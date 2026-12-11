import {SiteImage as Image} from "@/components/media/SiteImage";
import Link from "next/link";
import { FOOTER_GROUPS, LEGAL_LINKS } from "@/lib/footer";
import { COMPANY } from "@/lib/company";
import { getSection } from "@/lib/cms/server";
import { itemStr, list, str } from "@/lib/cms/fields";
import { FormattedText } from "@/components/content/FormattedText";
import { isFormattedText } from "@/lib/rich-text/content";

const GROUP_TITLE = "text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/45";
const GROUP_LINK =
  "flex min-h-11 items-center text-sm text-charcoal/70 transition-colors hover:text-charcoal sm:min-h-0 sm:py-1";

/**
 * Desktop/tablet render every group open, always visible. Mobile swaps to
 * native <details>/<summary> accordions — zero JS, fully accessible, no
 * hydration cost — per CLAUDE.md > FOOTER ("mobile accordion or stacked
 * groups"). The legal block (company name, tax code, address, contact) comes
 * from src/lib/company.ts — required for the Bộ Công Thương website
 * notification — and is hardcoded so CMS data can never hide it.
 */
export async function Footer() {
  const year = new Date().getFullYear();
  const content = await getSection("global.footer");
  const tagline = str(content, "tagline");
  const Tagline = isFormattedText(tagline) ? "div" : "p";
  const SOCIAL_LINKS = list(content, "social").map((item) => ({
    labelVi: itemStr(item, "label"),
    href: itemStr(item, "href") || "#",
  }));

  return (
    <footer className="relative border-t border-charcoal/10 bg-cloud-milk">
      <div className="mx-auto max-w-[1600px] px-[clamp(20px,4vw,64px)] py-[clamp(56px,8vh,96px)]">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16 xl:gap-20">
          <div className="max-w-[22rem]">
            <div className="relative h-9 w-[140px]">
              <Image slot={"static:footer.logo"}
                src="/images/brand/dopamind-mask-story-logo-cropped.png"
                alt="Dopamind Mask Story"
                fill
                sizes="140px"
                className="object-contain object-left"
              />
            </div>
            <Tagline className="mt-3 text-sm leading-relaxed text-charcoal/60">
              <FormattedText value={tagline} mode="block" />
            </Tagline>
          </div>

          {/* Mobile: accordion, one group open at a time by the user */}
          <div className="flex flex-col divide-y divide-charcoal/10 md:hidden">
            {FOOTER_GROUPS.map((group) => (
              <details key={group.titleVi} className="group py-1">
                <summary className={`flex cursor-pointer list-none items-center justify-between py-3 ${GROUP_TITLE}`}>
                  {group.titleVi}
                  <span aria-hidden className="text-charcoal/40 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ul className="flex flex-col pb-3">
                  {group.links.map((link) => (
                    <li key={link.href + link.labelVi}>
                      <Link href={link.href} className={GROUP_LINK}>
                        {link.labelVi}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <details className="group py-1">
              <summary className={`flex cursor-pointer list-none items-center justify-between py-3 ${GROUP_TITLE}`}>
                KẾT NỐI
                <span aria-hidden className="text-charcoal/40 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <ul className="flex flex-col pb-3">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.labelVi}>
                    <Link href={link.href} className={GROUP_LINK}>
                      <FormattedText value={link.labelVi} />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* Tablet + Desktop: adaptive grid, all groups always expanded */}
          <div className="hidden grid-cols-3 gap-x-6 gap-y-10 md:grid lg:grid-cols-5 lg:gap-x-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.titleVi} className="flex flex-col gap-3">
                <span className={GROUP_TITLE}>{group.titleVi}</span>
                <ul className="flex flex-col gap-1.5">
                  {group.links.map((link) => (
                    <li key={link.href + link.labelVi}>
                      <Link href={link.href} className={GROUP_LINK}>
                        {link.labelVi}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col gap-3">
              <span className={GROUP_TITLE}>KẾT NỐI</span>
              <ul className="flex flex-col gap-1.5">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.labelVi}>
                    <Link href={link.href} className={GROUP_LINK}>
                      <FormattedText value={link.labelVi} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-charcoal/10 pt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70">{COMPANY.legalName}</p>
          <dl className="mt-4 grid gap-x-10 gap-y-2.5 text-xs leading-relaxed text-charcoal/60 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto] lg:justify-start">
            <div>
              <dt className="inline text-charcoal/40">Mã số thuế: </dt>
              <dd className="inline">{COMPANY.taxCode}</dd>
            </div>
            <div className="sm:col-span-1 lg:col-span-2">
              <dt className="inline text-charcoal/40">Cấp bởi: </dt>
              <dd className="inline">
                {COMPANY.registration.issuedBy} · {COMPANY.registration.issueNote}
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="inline text-charcoal/40">Địa chỉ: </dt>
              <dd className="inline">{COMPANY.address}</dd>
            </div>
            <div>
              <dt className="inline text-charcoal/40">Điện thoại: </dt>
              <dd className="inline">
                <a href={COMPANY.phoneHref} className="hover:text-charcoal">
                  {COMPANY.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="inline text-charcoal/40">Email: </dt>
              <dd className="inline">
                <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-charcoal">
                  {COMPANY.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="inline text-charcoal/40">Giờ làm việc: </dt>
              <dd className="inline">{COMPANY.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-charcoal/10 pt-6 lg:flex-row lg:items-start lg:justify-between">
          <p className="text-xs text-charcoal/45">
            © {year} <FormattedText value={str(content, "copyright")} />
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-charcoal/55 underline underline-offset-4 transition-colors hover:text-charcoal"
                >
                  {link.labelVi}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

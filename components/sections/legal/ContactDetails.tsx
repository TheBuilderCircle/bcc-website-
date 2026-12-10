import Link from "next/link";
import Button from "@/components/ui/Button";
import { footerColumns } from "@/lib/content";
import { operator } from "@/lib/legal";
import { linkClass } from "@/components/sections/legal/Inline";
import SocialIcon, { isSocialName } from "@/components/ui/SocialIcon";

const enquiries = [
  { label: "Attend as a delegate", type: "delegate" },
  { label: "Apply to speak", type: "speaker" },
  { label: "Partner with BCCG", type: "partner" },
  { label: "Volunteer", type: "volunteer" },
] as const;

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-panel bg-card-light p-6 sm:p-8">
      <h2 className="font-space-grotesk text-md-tight font-medium text-ink-strong">{title}</h2>
      <div className="flex flex-col gap-2 font-body text-base leading-7 text-muted-on-light">
        {children}
      </div>
    </div>
  );
}

export default function ContactDetails() {
  return (
    <section className="bg-page py-20">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-6 px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Email">
            <p>
              For general questions, press, partnerships, privacy requests and anything about
              registration.
            </p>
            <p>
              <a href={`mailto:${operator.email}`} className={`${linkClass} text-lg font-medium`}>
                {operator.email}
              </a>
            </p>
          </Card>

          <Card title="Organiser">
            <p>
              {operator.event} ({operator.eventShort}) is convened by {operator.name} (
              {operator.short}), based in {operator.location}.
            </p>
            <p>
              <a
                href={operator.website}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                tbcghana.org
              </a>
            </p>
          </Card>

          <Card title="The event">
            <p>{operator.eventDate}</p>
            <p>{operator.venue}</p>
            <p>
              <a
                href="https://maps.app.goo.gl/AkwNTJ3FVbYZuWQB8"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                View on Google Maps
              </a>
            </p>
          </Card>

          <Card title="Follow us">
            <ul className="flex flex-col gap-1">
              {footerColumns.connect.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} inline-flex items-center gap-2.5 no-underline hover:underline`}
                  >
                    {isSocialName(item.label) && <SocialIcon name={item.label} className="h-5 w-5" />}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex flex-col items-center gap-6 rounded-panel bg-ink px-6 py-12 text-center sm:px-10">
          <h2 className="font-space-grotesk text-experience-title font-medium text-white">
            Looking to take part?
          </h2>
          <p className="max-w-[520px] font-body text-base leading-relaxed text-muted">
            Registration, speaker applications, partner enquiries and volunteering all start on the
            Register page. Registration is free.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {enquiries.map((e) => (
              <Button
                key={e.type}
                href={`/register?type=${e.type}`}
                variant={e.type === "delegate" ? "primary" : "outline-dark"}
                size="form"
              >
                {e.label}
              </Button>
            ))}
          </div>
          <p className="font-body text-sm text-muted">
            Need an answer fast? Try the{" "}
            <Link href="/faq" className="text-white underline underline-offset-2 hover:text-accent">
              FAQ
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

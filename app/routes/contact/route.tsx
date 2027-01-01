import { PageHeader } from "~/components/layout/page-header";
import { Reveal } from "~/components/ui/reveal";
import { Section } from "~/components/layout/section";
import { contact, site } from "~/data/content";

export function meta() {
  return [
    { title: contact.meta.title },
    { name: "description", content: contact.meta.description },
  ];
}

export default function Contact() {
  return (
    <>
      <PageHeader
        title={contact.title}
        description={contact.description}
      />
      <Section title={contact.detailsTitle}>
        <Reveal>
          <address className="not-italic">
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="font-title font-semibold">
                  {contact.emailLabel}
                </dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex min-h-12 items-center break-all text-brand hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-title font-semibold">
                  {contact.locationLabel}
                </dt>
                <dd className="flex min-h-12 items-center text-muted">
                  {site.location}
                </dd>
              </div>
            </dl>
          </address>
        </Reveal>
      </Section>
    </>
  );
}

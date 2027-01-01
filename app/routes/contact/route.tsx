import { PageHeader } from "~/components/page-header";
import { Reveal } from "~/components/reveal";
import { Section } from "~/components/section";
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
          <address className="grid gap-6 not-italic sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">{contact.emailLabel}</h3>
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-12 items-center break-all text-brand hover:underline"
              >
                {site.email}
              </a>
            </div>
            <div>
              <h3 className="font-semibold">{contact.locationLabel}</h3>
              <p className="flex min-h-12 items-center text-muted">{site.location}</p>
            </div>
          </address>
        </Reveal>
      </Section>
    </>
  );
}

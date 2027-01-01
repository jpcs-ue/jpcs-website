import { notFound } from "~/data/content";

import { ButtonLink } from "~/components/ui/button-link";
import { StatusPage } from "./status-page";

export function NotFoundPage() {
  return (
    <>
      <title>{notFound.metaTitle}</title>
      <StatusPage
        status={404}
        title={notFound.title}
        description={notFound.description}
        actions={
          <>
            <ButtonLink to={notFound.primaryLink.to}>
              {notFound.primaryLink.label}
            </ButtonLink>
            <ButtonLink to={notFound.secondaryLink.to} variant="secondary">
              {notFound.secondaryLink.label}
            </ButtonLink>
          </>
        }
      />
    </>
  );
}

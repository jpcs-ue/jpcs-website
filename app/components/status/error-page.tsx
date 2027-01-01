import { error } from "~/data/content";

import { ButtonLink } from "~/components/ui/button-link";
import { StatusPage } from "./status-page";

type ErrorPageProps = {
  status?: number;
  /** Technical details. Only pass these in development. */
  stack?: string;
};

export function ErrorPage({ status, stack }: ErrorPageProps) {
  return (
    <>
      <title>{error.metaTitle}</title>
      <StatusPage
        status={status}
        title={error.title}
        description={error.description}
        actions={
          <>
            {/* A full page load, so it also recovers from a broken app state. */}
            <a
              href=""
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-brand px-6 font-medium text-on-brand hover:bg-brand-hover"
            >
              {error.retryLabel}
            </a>
            <ButtonLink to={error.homeLink.to} variant="secondary" reloadDocument>
              {error.homeLink.label}
            </ButtonLink>
          </>
        }
      >
        {stack && (
          <pre className="mt-10 overflow-x-auto rounded-md bg-raised p-4 text-sm">
            <code>{stack}</code>
          </pre>
        )}
      </StatusPage>
    </>
  );
}

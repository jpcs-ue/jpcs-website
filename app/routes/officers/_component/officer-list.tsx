import { officers } from "~/data/content";

export function OfficerList() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {officers.items.map(({ role, name }) => (
        <div key={role} className="rounded-md border border-line p-5">
          <dt className="text-muted">{role}</dt>
          <dd className="mt-1 text-lg font-semibold">{name}</dd>
        </div>
      ))}
    </dl>
  );
}

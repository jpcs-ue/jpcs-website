type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-10 pb-4 sm:px-6 md:pt-16 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
    </header>
  );
}

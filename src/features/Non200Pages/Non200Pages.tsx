interface Non200PagesProps {
  code: string;
  title: string;
  children: React.ReactNode;
}

export function Non200Pages({ code, title, children }: Non200PagesProps) {
  return (
    <section className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center gap-6 p-4 text-center">
      <p className="text-7xl font-black">{code}</p>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {children}
    </section>
  );
}

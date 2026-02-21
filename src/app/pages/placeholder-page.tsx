import { Link } from "react-router";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="p-6 md:p-8">
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-8">
        <p className="text-sm text-muted-foreground">Module</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {description ?? "Cette page est prête à être implémentée."}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Retour au dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-5 py-7 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <div className="max-w-lg text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">404</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Deze pagina liep niet helemaal voor.</h1>
          <p className="mt-5 text-lg text-fg-muted">
            Wat je zocht is verplaatst, verwijderd of nooit gepubliceerd.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Ga naar Human Ahead
            </Button>
            <Button href="/courses" variant="secondary" size="lg">
              Zoeken
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

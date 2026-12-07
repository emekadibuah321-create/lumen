export function AnimatedBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="blob blob-delay absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/30 blur-3xl" />
        <div className="blob blob-slow absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-teal/30 blur-3xl" />
      </div>
      {children}
    </div>
  );
}
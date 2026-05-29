export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-2xl border border-border/70 bg-card p-6 text-center">
        <p className="text-sm text-muted-foreground">Loading your dashboard...</p>
      </div>
    </main>
  );
}

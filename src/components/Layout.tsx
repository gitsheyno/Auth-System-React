import { Outlet } from "react-router-dom";
import { Separator } from "./ui/separator";

export default function Layout() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <div className="rounded-xl border bg-background shadow-sm">
          <div className="px-6 py-5">
            <h1 className="text-lg font-semibold tracking-tight">
              Access Portal
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Navigate pages based on your assigned roles.
            </p>
          </div>
          <Separator />
          <main className="p-6">
            <Outlet />
          </main>
        </div>

        <footer className="mx-auto mt-6 text-center text-xs text-muted-foreground">
          Demo UI (shadcn + Tailwind)
        </footer>
      </div>
    </div>
  );
}

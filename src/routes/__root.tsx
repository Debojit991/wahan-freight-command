import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1220] px-4 text-white">
      <div className="max-w-md rounded-xl border border-white/15 bg-[#131C2E] p-8">
        <p className="text-xs font-semibold tracking-wider text-[#D9381E] uppercase">404</p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you are looking for does not exist. Return to Wahan India Logistics.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#D9381E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B92D16]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1220] px-4 text-white">
      <div className="max-w-md rounded-xl border border-white/15 bg-[#131C2E] p-8">
        <h1 className="font-display text-2xl font-bold tracking-tight">Unable to load page</h1>
        <p className="mt-2 text-sm text-slate-300">
          An unexpected error occurred. Refresh the view or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg bg-[#D9381E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B92D16]"
          >
            Try Again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/40"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Wahan India Logistics — Pan-India 3PL, Warehousing & Freight",
      },
      {
        name: "description",
        content:
          "Pan-India enterprise 3PL, high-bay warehousing, railway-siding CFA, and GPS-tracked line-haul transportation across India.",
      },
      { name: "author", content: "Wahan India Logistics" },
      {
        property: "og:title",
        content: "Wahan India Logistics — Pan-India 3PL, Warehousing & Freight",
      },
      {
        property: "og:description",
        content:
          "Reliable warehousing, CFA, integrated 3PL, and pan-India freight corridors built for enterprise scale.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

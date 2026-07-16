import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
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
      { title: "Bras Motors — Driven by Excellence. Defined by Legacy." },
      {
        name: "description",
        content:
          "For decades, Bras Motors has delivered premium automotive experiences across Nigeria through world-class vehicles, trusted partnerships and exceptional after-sales service.",
      },
      {
        name: "keywords",
        content:
          "luxury cars Nigeria, Bras Motors, Mercedes-Benz Nigeria, Bentley Lagos, Porsche Abuja, premium dealership Lagos, aftersales workshop Nigeria, luxury car showroom",
      },
      { name: "author", content: "Bras Motors" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Bras Motors — Driven by Excellence" },
      {
        property: "og:description",
        content:
          "Nigeria's premier automotive company. Luxury mobility, premium vehicle sales, and world-class after-sales service.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Bras Motors" },
      { property: "og:url", content: "https://brasmotors.ng/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bras Motors — Driven by Excellence" },
      {
        name: "twitter:description",
        content:
          "Nigeria's premier automotive company. Luxury mobility, premium vehicle sales, and world-class after-sales service.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "canonical", href: "https://brasmotors.ng/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: "Bras Motors",
    image: ["https://brasmotors.ng/assets/showroom-exterior.jpg"],
    description:
      "Nigeria's premier automotive company. Delivering luxury mobility, premium sales, and world-class after-sales service since 1987.",
    url: "https://brasmotors.ng",
    telephone: "+23410000000",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Adetokunbo Ademola, VI",
      addressLocality: "Lagos",
      addressRegion: "Lagos State",
      postalCode: "100001",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.4281,
      longitude: 3.4219,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/brasmotors",
      "https://www.facebook.com/brasmotors",
      "https://twitter.com/brasmotors",
    ],
    brand: [
      {
        "@type": "Brand",
        name: "Mercedes-Benz",
      },
      {
        "@type": "Brand",
        name: "Bentley",
      },
      {
        "@type": "Brand",
        name: "Porsche",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
/*
 * Lenis's own stylesheet, and it is not optional. Its first rule is
 * `html.lenis, html.lenis body { height: auto }`, and that rule is what keeps
 * the scroll limit honest.
 *
 * Lenis caches a scroll limit of `documentElement.scrollHeight - innerHeight`
 * and re-reads it only when a ResizeObserver on <html> fires. A ResizeObserver
 * watches a *box*, so pinning the root to `height: 100%` pins it to the
 * viewport forever: the page can grow underneath it and the observer never
 * fires. The limit measured during hydration is then the limit for the life of
 * the page. See SmoothScroll.tsx for what that looks like from the user's side.
 */
import "lenis/dist/lenis.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CommandPaletteProvider } from "@/components/CommandPalette";
import { AnalyticsListener } from "@/components/AnalyticsListener";
import { Cursor } from "@/components/Cursor";
import { FloatingContact } from "@/components/FloatingContact";
import { RegionSync } from "@/components/pricing/RegionPricing";
import { REGION_SCRIPT } from "@/lib/region";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/data/config";
import { JsonLd, siteGraph } from "@/lib/seo";
import { getAllPosts } from "@/data/blog";
import { projects } from "@/data/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/*
 * The display face: a grotesk with some character in it (the g, the a, the
 * ink traps at the heavy weights), used at 800 for the wordmark and every
 * heading. Variable on the optical-size axis only, so the big sizes
 * draw tighter and the small labels looser. (The width axis was never used
 * and added to the one font file every page downloads.)
 */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

/*
 * The <title> carries what someone searching for the service types, not just
 * the name: the role, the work and where it's done. Pages override it through
 * the template below; this is the homepage's and the fallback.
 */
const title = `${siteConfig.name} — Creative & Full-Stack Software Developer in Doha and Islamabad`;
const description =
  "Creative and full-stack developer in Doha and Islamabad: websites with motion and 3D, web apps, in-house software, APIs and databases, plus social media content and brand design.";

/*
 * Plausible's per-site script URL (Site settings → "Site installation" in the
 * dashboard, e.g. https://plausible.io/js/pa-XXXXXXXX.js). Unset means no
 * script, and every track() call quietly does nothing.
 */
const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description,
  keywords: [
    "Creative Developer",
    "Full-Stack Developer",
    "Software Developer",
    "Custom Software Development",
    "In-house Software",
    "Python Developer",
    "Go Developer",
    "Rust Developer",
    "Laravel Developer",
    "API Development",
    "Database Design",
    "Web Apps",
    "Landing Page",
    "Interactive 3D",
    "Next.js",
    "Social Media Content",
    "Brand Design",
    "Creative Strategy",
    "Doha",
    "Islamabad",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title,
    description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const posts = getAllPosts();
  // Only what the palette lists. Passing the full projects array would ship
  // every case study's prose to the client on every page.
  const searchableProjects = projects.map(({ slug, title, category }) => ({ slug, title, category }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} antialiased`}
    >
      <head>
        {/* Picks the price region before first paint, so no one sees the
            other currency flash first. See src/lib/region.ts. */}
        <script dangerouslySetInnerHTML={{ __html: REGION_SCRIPT }} />
        {/* Who runs the site and what the business is, for every page's graph. */}
        <JsonLd data={siteGraph()} />
      </head>
      {/* min-h-dvh, not min-h-full: the sticky footer needs to measure against
          the viewport, not against a percentage of <html> — which is `auto`
          both before Lenis mounts and after lenis.css applies. */}
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        {/* Light-only: there is no theme provider and no toggle. */}
        <MotionProvider>
          <CommandPaletteProvider posts={posts} projects={searchableProjects}>
            <SmoothScroll>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SmoothScroll>
            <AnalyticsListener />
          <RegionSync />
            <FloatingContact />
            <Cursor />
          </CommandPaletteProvider>
        </MotionProvider>
      </body>

      {/*
       * Cloudflare Web Analytics. The token is public by design — it ships in
       * the HTML either way — so it lives here rather than in the environment.
       *
       * Through next/script rather than a raw tag so it loads exactly once
       * across client-side navigations; a plain tag in the root layout would
       * re-run on every route change. `afterInteractive` over `lazyOnload`
       * because the latter waits for browser idle, which can miss a quick
       * bounce — the visit most worth counting.
       *
       * Counts are a floor, not a total: the beacon is client-side, so
       * adblockers remove an unmeasurable slice of real traffic.
       *
       * Production only, so `next dev` refreshes stay out of the numbers.
       * NODE_ENV is inlined at build time, so this compiles the beacon out of
       * the development bundle entirely rather than deciding at runtime.
       */}
      {process.env.NODE_ENV === "production" && (
        <Script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "d500335376f846078037fea7d9f38dc0"}'
          strategy="afterInteractive"
        />
      )}

      {/*
       * Plausible, for the custom events Cloudflare's beacon can't record —
       * pricing views, quote starts and submits, booking and social clicks
       * (see lib/analytics.ts). The inline stub queues any event fired before
       * the script arrives, so an early click isn't lost. Production only, for
       * the same reason as the beacon.
       */}
      {process.env.NODE_ENV === "production" && plausibleSrc && (
        <>
          <Script id="plausible-init" strategy="afterInteractive">
            {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`}
          </Script>
          <Script src={plausibleSrc} strategy="afterInteractive" />
        </>
      )}
    </html>
  );
}

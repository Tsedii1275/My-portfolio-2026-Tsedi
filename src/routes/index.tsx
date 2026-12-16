import { createFileRoute } from "@tanstack/react-router";
import { Cursor, Preloader, Companion } from "@/components/portfolio/fx";
import { profile, skills } from "@/components/portfolio/data";
import { Nav, Hero, Marquee, About, Works, Experience, Skills, Education, Contact } from "@/components/portfolio/sections";

const siteUrl = (import.meta.env["VITE_SITE_URL"] ?? "").trim().replace(/\/+$/, "");
const pageTitle = "Tseday Teka — Full-Stack Developer, UI/UX & Graphic Designer";
const pageDescription =
  "Portfolio of Tseday Teka — Full-Stack Developer, UI/UX & Graphic Designer in Addis Ababa building web apps, design systems, and automated workflows.";
const ogImageUrl = siteUrl ? `${siteUrl}/og-image.png` : "/og-image.png";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": siteUrl ? `${siteUrl}/#person` : "#person",
      name: profile.name,
      jobTitle: "Full-Stack Developer & Creative Designer",
      description: pageDescription,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      image: siteUrl ? `${siteUrl}/tseday-teka.jpg` : "/tseday-teka.jpg",
      ...(siteUrl ? { url: `${siteUrl}/` } : {}),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Addis Ababa University",
      },
      worksFor: {
        "@type": "Organization",
        name: "Dashen Bank",
      },
      sameAs: profile.socials.map((s) => s.href),
      knowsAbout: ["Full-Stack Development", "UI/UX Design", "Graphic Design", ...skills.flatMap((group) => group.items)],
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl ? `${siteUrl}/#profilepage` : "#profilepage",
      name: pageTitle,
      description: pageDescription,
      inLanguage: "en",
      ...(siteUrl ? { url: `${siteUrl}/` } : {}),
      mainEntity: {
        "@id": siteUrl ? `${siteUrl}/#person` : "#person",
      },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      {
        name: "keywords",
        content:
          "Tseday Teka, Full-Stack Developer, UI/UX Designer, Graphic Designer, Frontend Developer, React, Next.js, TypeScript, Figma, BPMN, Flowable, Addis Ababa, Ethiopia, Portfolio",
      },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      ...(siteUrl ? [{ property: "og:url", content: `${siteUrl}/` }] : []),
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Tseday Teka — Full-Stack Developer & Creative Designer" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: ogImageUrl },
      { name: "twitter:image:alt", content: "Tseday Teka — Full-Stack Developer & Creative Designer" },
    ],
    ...(siteUrl ? { links: [{ rel: "canonical", href: `${siteUrl}/` }] } : {}),
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain relative overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Preloader />
      <Cursor />
      <Nav />
      <Companion />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Works />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}

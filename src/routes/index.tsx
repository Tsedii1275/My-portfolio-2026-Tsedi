import { createFileRoute } from "@tanstack/react-router";
import { Cursor, Preloader, Companion } from "@/components/portfolio/fx";
import { Nav, Hero, Marquee, About, Works, Experience, Skills, Education, Contact } from "@/components/portfolio/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tseday Teka — Full-Stack Developer & Creative Designer" },
      { name: "description", content: "Portfolio of Tseday Teka: UI/UX design, graphic design and web development." },
      { property: "og:title", content: "Tseday Teka — Full-Stack Developer & Creative Designer" },
      { property: "og:description", content: "UI/UX design, graphic design and web development portfolio." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain relative overflow-x-clip">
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

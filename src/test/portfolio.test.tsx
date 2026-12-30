import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Companion, Cursor, ThemeToggle } from "@/components/portfolio/fx";
import { skills } from "@/components/portfolio/data";
import { SkillIcon } from "@/components/portfolio/skill-icons";
import { About, Contact, Hero, Nav, Skills, Works } from "@/components/portfolio/sections";

class MockIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Nav", () => {
  it("renders Tseday Teka as a clickable homepage link and removes Portfolio text", () => {
    render(<Nav />);

    const brandLink = screen.getByRole("link", { name: /tseday teka/i });
    expect(brandLink).toHaveAttribute("href", "#home");
    expect(brandLink).toHaveTextContent("Tseday Teka");
    expect(screen.queryByText(/portfolio/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/i live for/i)).not.toBeInTheDocument();
  });
});

describe("Hero", () => {
  it("renders the required name, prominent heading, supporting text, and social links", () => {
    render(<Hero />);

    expect(screen.getAllByText("Tseday Teka")).toHaveLength(1);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveAttribute("aria-label", "Full-Stack Developer Creative Designer");
    expect(heading.textContent).toContain("Full-Stack");
    expect(heading.textContent).toContain("Developer");
    expect(heading.textContent).toContain("Creative");
    expect(heading.textContent).toContain("Designer");
    expect(heading.textContent).not.toContain("&");

    expect(
      screen.getAllByText("I build digital experiences through thoughtful design, clean code, and creative problem-solving."),
    ).toHaveLength(1);
    expect(screen.queryByText(/portfolio/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/i live for/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/est\. 2023/i)).not.toBeInTheDocument();

    for (const label of ["LinkedIn", "GitHub", "Behance", "Dribbble"]) {
      expect(screen.getByRole("link", { name: new RegExp(label, "i") })).toBeInTheDocument();
    }
  });
});

describe("Companion", () => {
  it("stays hidden on coarse-pointer (mobile/touch) devices", () => {
    const { container } = render(<Companion />);
    expect(container.firstChild).toBeNull();
  });

  it("follows mouse movement with non-blocking pointer-events-none on desktop", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(pointer: fine)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<Companion />);
    const companionEl = container.firstElementChild as HTMLElement | null;
    expect(companionEl).not.toBeNull();
    expect(companionEl).toHaveClass("pointer-events-none");

    fireEvent.mouseMove(window, { clientX: 200, clientY: 160 });
    expect(companionEl).toHaveAttribute("aria-hidden", "true");
  });

  it("renders a light cursor dot and circle classes for dark mode on desktop", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(pointer: fine)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<Cursor />);
    const dots = container.querySelectorAll("div");
    expect(dots).toHaveLength(2);
    expect(dots[0]).toHaveClass("dark:bg-foreground");
    expect(dots[1]).toHaveClass("dark:border-foreground/90");
  });
});

describe("Works", () => {
  it("renders Church App cover and opens its detail modal with all 14 app screens", () => {
    render(<Works />);

    const churchCard = screen.getByRole("button", { name: /open church app/i });
    expect(screen.getByAltText("Church App")).toHaveAttribute("src", "/projects/church-app-cover.jpg");

    fireEvent.click(churchCard);

    const dialog = screen.getByRole("dialog", { name: "Church App" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/church app — /i)).toHaveLength(14);
  });

  it("renders UniMetrics cover and opens its detail modal with all 6 app screens", () => {
    render(<Works />);

    const unimetricsCard = screen.getByRole("button", { name: /open unimetrics/i });
    expect(screen.getByAltText("UniMetrics")).toHaveAttribute("src", "/projects/unimetrics-cover.png");

    fireEvent.click(unimetricsCard);

    const dialog = screen.getByRole("dialog", { name: "UniMetrics" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/unimetrics — /i)).toHaveLength(6);
  });

  it("renders Kuncho cover and opens its detail modal with all 3 screens", () => {
    render(<Works />);

    const kunchoCard = screen.getByRole("button", { name: /open kuncho/i });
    expect(screen.getByAltText("Kuncho")).toHaveAttribute("src", "/projects/kuncho/landing-page.png");

    fireEvent.click(kunchoCard);

    const dialog = screen.getByRole("dialog", { name: "Kuncho" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/kuncho — /i)).toHaveLength(3);
  });

  it("renders SpareWork cover and opens its detail modal with all 10 screens", () => {
    render(<Works />);

    const spareworkCard = screen.getByRole("button", { name: /open sparework/i });
    expect(screen.getByAltText("SpareWork")).toHaveAttribute("src", "/projects/sparework/landing-page-alt.png");

    fireEvent.click(spareworkCard);

    const dialog = screen.getByRole("dialog", { name: "SpareWork" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/sparework — /i)).toHaveLength(10);
  });

  it("renders BEREA Church cover and opens its detail modal with all 3 screens", () => {
    render(<Works />);

    const bereaCard = screen.getByRole("button", { name: /open berea church/i });
    expect(screen.getByAltText("BEREA Church")).toHaveAttribute("src", "/projects/berea/home.png");

    fireEvent.click(bereaCard);

    const dialog = screen.getByRole("dialog", { name: "BEREA Church" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/berea church — /i)).toHaveLength(3);
  });

  it("renders HHS NGO cover and opens its detail modal with all 3 screens", () => {
    render(<Works />);

    const hhsCard = screen.getByRole("button", { name: /open hhs ngo/i });
    expect(screen.getByAltText("HHS NGO")).toHaveAttribute("src", "/projects/hhs/event-register.png");

    fireEvent.click(hhsCard);

    const dialog = screen.getByRole("dialog", { name: "HHS NGO" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/hhs ngo — /i)).toHaveLength(3);
  });

  it("renders Zeilla cover and opens its detail modal with all 5 screens", () => {
    render(<Works />);

    const zeillaCard = screen.getByRole("button", { name: /open zeilla/i });
    expect(screen.getByAltText("Zeilla")).toHaveAttribute("src", "/projects/zeilla/update-home.png");

    fireEvent.click(zeillaCard);

    const dialog = screen.getByRole("dialog", { name: "Zeilla" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/zeilla — /i)).toHaveLength(5);
  });

  it("renders Knudsen Consultancy cover and opens its detail modal with 2 landing sections", () => {
    render(<Works />);

    const knudsenCard = screen.getByRole("button", { name: /open knudsen consultancy/i });
    expect(screen.getByAltText("Knudsen Consultancy")).toHaveAttribute("src", "/projects/knudsen/cover.jpg");

    fireEvent.click(knudsenCard);

    const dialog = screen.getByRole("dialog", { name: "Knudsen Consultancy" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/knudsen consultancy — /i)).toHaveLength(2);
  });

  it("renders all 8 graphic works and opens Hebron Coffee detail with 18 brand guidelines pages", async () => {
    render(<Works />);

    fireEvent.click(screen.getByRole("tab", { name: /graphic design/i }));

    expect(await screen.findByAltText("Hebron Coffee", {}, { timeout: 2000 })).toHaveAttribute(
      "src",
      "/projects/graphic/hebron/1.png",
    );
    expect(screen.getByAltText("Asnakech Worku — Lady with Krar")).toHaveAttribute("src", "/projects/graphic/asnakech-worku.jpg");
    expect(screen.getByAltText("King Jah — Haile Selassie I")).toHaveAttribute("src", "/projects/graphic/king-jah.png");

    fireEvent.click(screen.getByRole("button", { name: /open hebron coffee/i }));

    const dialog = await screen.findByRole("dialog", { name: "Hebron Coffee" }, { timeout: 2000 });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByAltText(/hebron coffee — /i)).toHaveLength(18);
  });

  it("opens single-page graphic works in a clean single-image dialog without multi-page gallery", async () => {
    render(<Works />);

    fireEvent.click(screen.getByRole("tab", { name: /graphic design/i }));
    fireEvent.click(await screen.findByRole("button", { name: /open asnakech worku — lady with krar/i }, { timeout: 2000 }));

    const dialog = await screen.findByRole("dialog", { name: "Asnakech Worku — Lady with Krar" }, { timeout: 2000 });
    expect(dialog).toBeInTheDocument();
    expect(screen.queryByText(/brand guidelines pages/i)).not.toBeInTheDocument();
  });

  it("renders web projects with live links and repository links where provided", async () => {
    render(<Works />);

    const workTabs = screen.getAllByRole("tab");
    expect(workTabs.map((t) => t.textContent)).toEqual(["UI/UX Design", "Website Development", "Graphic Design"]);

    fireEvent.click(screen.getByRole("tab", { name: /website development/i }));

    expect(await screen.findByText("Dr. Fekede Agwar Debel", {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.getByText("Jebena Buna")).toBeInTheDocument();
    expect(screen.getByText("Nomino")).toBeInTheDocument();
    expect(screen.getByText("Tesfa Works")).toBeInTheDocument();

    expect(screen.getByAltText("Dr. Fekede Agwar Debel")).toHaveAttribute("src", "/projects/web/dr-fekede-agwar.png");
    expect(screen.getByAltText("Jebena Buna")).toHaveAttribute("src", "/projects/web/jebena-buna.png");
    expect(screen.getByAltText("Nomino")).toHaveAttribute("src", "/projects/web/nomino.png");
    expect(screen.getByAltText("Tesfa Works")).toHaveAttribute("src", "/projects/web/tesfa-works.png");

    const liveLinks = screen.getAllByRole("link", { name: /live demo/i });
    expect(liveLinks).toHaveLength(4);
    expect(liveLinks[0]).toHaveAttribute("href", "https://drfekede-agwar.vercel.app/");
    expect(liveLinks[1]).toHaveAttribute("href", "https://jebena-buna.vercel.app/");
    expect(liveLinks[2]).toHaveAttribute("href", "https://nomino-flame.vercel.app/");
    expect(liveLinks[3]).toHaveAttribute("href", "https://tesfa-works.vercel.app/en");

    const repoLinks = screen.getAllByRole("link", { name: /repository/i });
    expect(repoLinks).toHaveLength(2);
    expect(repoLinks[0]).toHaveAttribute("href", "https://github.com/Tsedii1275/Dr.Fekede-Agwar");
    expect(repoLinks[1]).toHaveAttribute("href", "https://github.com/Tsedii1275/Jebena-Buna");
  });
});

describe("Skills", () => {
  it("renders tool logos beside every skill across all skill groups", async () => {
    render(<Skills />);

    const reactSkill = screen.getByText("React.js").closest("span")?.parentElement;
    expect(reactSkill?.querySelector("svg")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /ui\/ux & design/i }));
    const figmaText = await screen.findByText("Figma", {}, { timeout: 2000 });
    expect(figmaText.closest("span")?.parentElement?.querySelector("svg")).not.toBeNull();

    for (const group of skills) {
      for (const item of group.items) {
        const { container } = render(<SkillIcon name={item} />);
        expect(container.querySelector("svg")).not.toBeNull();
      }
    }
  });
});

describe("ThemeToggle", () => {
  it("defaults to light mode and toggles dark mode when clicked", () => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();

    render(<ThemeToggle />);

    const toggle = screen.getByRole("button", { name: /switch to dark mode/i });
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(screen.getByRole("button", { name: /switch to light mode/i })).toBeInTheDocument();

    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });
});

describe("About", () => {
  it("renders the updated bio and links Download CV directly to Tseday_Teka_latest_CV.pdf", () => {
    render(<About />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /I'm a Full-Stack Developer and UI\/UX Designer passionate about building/i,
    );
    expect(
      screen.getByText(/I work with React, JavaScript, Java, Spring Boot, MySQL, and Figma/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Always open to learning, collaboration, and new opportunities\./i),
    ).toBeInTheDocument();

    const downloadLink = screen.getByRole("link", { name: /download cv/i });
    expect(downloadLink).toHaveAttribute("href", "/Tseday_Teka_latest_CV.pdf");
    expect(downloadLink).toHaveAttribute("download", "Tseday_Teka_latest_CV.pdf");
  });
});

describe("Contact", () => {
  it("renders email and phone links, sends via Web3Forms, and auto-hides the success pop-up", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: "Form submitted successfully" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<Contact />);

    expect(screen.getAllByRole("link", { name: /tsediteka1@gmail\.com/i })[0]).toHaveAttribute("href", "mailto:tsediteka1@gmail.com");
    expect(screen.getAllByRole("link", { name: /\+251 944725108/i })[0]).toHaveAttribute("href", "tel:+251944725108");

    fireEvent.change(screen.getByPlaceholderText("Your name"), { target: { value: "Abebe" } });
    fireEvent.change(screen.getByPlaceholderText("Your email"), { target: { value: "abebe@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Tell me about your project"), { target: { value: "Need a web app" } });

    vi.useFakeTimers();
    try {
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: /send message/i }));
      });

      expect(screen.getByText("Message sent!")).toBeInTheDocument();
      expect(fetchMock).toHaveBeenCalledWith(
        "https://api.web3forms.com/submit",
        expect.objectContaining({
          method: "POST",
        }),
      );
      const sentBody = fetchMock.mock.calls[0]?.[1]?.body as FormData;
      expect(sentBody.get("access_key")).toBe("f8d54fc4-5147-4d53-b9a0-a44ae9843c0e");
      expect(sentBody.get("name")).toBe("Abebe");
      expect(sentBody.get("email")).toBe("abebe@example.com");
      expect(sentBody.get("message")).toBe("Need a web app");

      act(() => {
        vi.advanceTimersByTime(4500);
      });

      expect(screen.queryByText("Message sent!")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("shows a fallback email link when message delivery fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network down")));

    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText("Your name"), { target: { value: "Sara" } });
    fireEvent.change(screen.getByPlaceholderText("Your email"), { target: { value: "sara@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Tell me about your project"), { target: { value: "Design project" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByRole("link", { name: /open in email app instead/i })).toHaveAttribute("href", expect.stringContaining("mailto:tsediteka1@gmail.com"));
  });
});

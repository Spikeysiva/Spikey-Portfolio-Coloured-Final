import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar, RoutePath } from "./components/Navbar";
import { FloatingDock } from "./components/FloatingDock";
import { HeroSection } from "./components/HeroSection";
import { MarqueeRibbon } from "./components/MarqueeRibbon";
import { AboutCanvasSection } from "./components/AboutCanvasSection";
import { BrandNeedsTicket } from "./components/BrandNeedsTicket";
import { FeaturedCarousel } from "./components/FeaturedCarousel";
import { ProcessSection } from "./components/ProcessSection";
import { FaqAndCtaSection } from "./components/FaqAndCtaSection";
import { ProjectsPage } from "./components/ProjectsPage";
import { AboutPage } from "./components/AboutPage";
import { PlaygroundPage } from "./components/PlaygroundPage";
import { CaseStudyModal, CollaborateModal, ShowreelModal } from "./components/Modals";
import { StudioFooter } from "./components/StudioFooter";
import { GooeyScrollRail } from "./components/GooeyScrollRail";
import { FollowMeRail } from "./components/FollowMeRail";
import { PortfolioProject } from "./data/portfolioData";
import { isSoundEnabled, playClick, setSoundEnabled } from "./utils/sound";
import {
  ATMOSPHERE_LIST,
  AtmosphereId,
  AtmosphereTheme,
  createCustomAtmosphere,
} from "./utils/theme";

function normalizeRoute(pathname: string): RoutePath {
  if (pathname === "/about") return "/about";
  if (pathname === "/projects") return "/projects";
  if (pathname === "/playground" || pathname === "/play-ground") return "/playground";
  return "/";
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [collaborateOpen, setCollaborateOpen] = useState(false);
  const [collaborateService, setCollaborateService] = useState("Brand Identity");
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const [isLoading, setIsLoading] = useState(true);
  const [atmospheres, setAtmospheres] = useState<AtmosphereTheme[]>(ATMOSPHERE_LIST);
  const [atmosphereId, setAtmosphereId] = useState<AtmosphereId>("solar");
  const [themeMode, setThemeMode] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("spikey-theme") === "light" ? "light" : "dark";
  });
  const atmosphere = atmospheres.find((a) => a.id === atmosphereId) ?? atmospheres[0];

  const handleAddAtmosphere = (hex: string, customLabel?: string) => {
    const normalized = hex.toUpperCase();
    const presetMatch = ATMOSPHERE_LIST.find((a) => a.primary.toUpperCase() === normalized);
    if (presetMatch) {
      setAtmosphereId(presetMatch.id);
      return;
    }
    const nextTheme = createCustomAtmosphere(normalized, customLabel);
    setAtmospheres((prev) => {
      const withoutCustom = prev.filter((a) => a.id !== "custom");
      return [...withoutCustom, nextTheme];
    });
    setAtmosphereId("custom");
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent-primary", atmosphere.primary);
    root.style.setProperty("--accent-on-primary", atmosphere.onPrimary);
    root.style.setProperty("--accent-secondary", atmosphere.secondary);
    root.style.setProperty("--accent-highlight", atmosphere.highlight);
    root.style.setProperty("--accent-soft", atmosphere.softTint);
  }, [atmosphere]);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = themeMode === "dark";
    root.classList.toggle("dark", isDark);
    try {
      window.localStorage.setItem("spikey-theme", themeMode);
    } catch {
      // Ignore storage failures
    }
    const metaTheme = document.querySelector("meta[name='theme-color']");
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#0D0E12" : "#FAF8F4");
    }
  }, [themeMode]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("button, [role='button']");
      if (!interactive) return;
      if (interactive.getAttribute("data-sound-custom") === "true") return;
      playClick();
    };
    document.addEventListener("click", onGlobalClick);
    return () => document.removeEventListener("click", onGlobalClick);
  }, []);

  const navigate = (next: RoutePath) => {
    if (next !== route) {
      window.history.pushState({}, "", next);
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCollaborate = (service = "Brand Identity") => {
    setCollaborateService(service);
    setCollaborateOpen(true);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClick();
  };

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            onComplete={() => setIsLoading(false)}
            themeMode={themeMode}
            onToggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>
      <div
        className="relative min-h-screen bg-[#FAF8F4] dark:bg-[#0D0E12] text-[#111215] dark:text-[#FAF8F4] flex flex-col transition-colors duration-200"
        style={
          {
            "--accent-primary": atmosphere.primary,
            "--accent-on-primary": atmosphere.onPrimary,
            "--accent-secondary": atmosphere.secondary,
            "--accent-highlight": atmosphere.highlight,
            "--accent-soft": atmosphere.softTint,
          } as React.CSSProperties
        }
      >
        <Navbar
          activePath={route}
          onNavigate={navigate}
          onOpenShowreel={() => setShowreelOpen(true)}
          themeMode={themeMode}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1">
          {route === "/about" ? (
            <AboutPage
              onViewProjects={() => navigate("/projects")}
              onCollaborate={() => openCollaborate()}
            />
          ) : route === "/projects" ? (
            <ProjectsPage
              onOpenProject={(project) => setSelectedProject(project)}
              onOpenShowreel={() => setShowreelOpen(true)}
            />
          ) : route === "/playground" ? (
            <PlaygroundPage atmosphere={atmosphere} onCollaborate={() => openCollaborate()} />
          ) : (
            <>
              <HeroSection
                atmosphere={atmosphere}
                atmospheres={atmospheres}
                onChangeAtmosphere={setAtmosphereId}
                onAddAtmosphere={handleAddAtmosphere}
                onCollaborate={() => openCollaborate()}
                onGoAbout={() => navigate("/about")}
                onExploreWork={() => {
                  const el = document.getElementById("featured-work");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else navigate("/projects");
                }}
                onOpenShowreel={() => setShowreelOpen(true)}
              />
              <MarqueeRibbon />
              <AboutCanvasSection onGoAbout={() => navigate("/about")} />
              <BrandNeedsTicket onSelectService={(service) => openCollaborate(service)} />
              <FeaturedCarousel
                onOpenProject={(project) => setSelectedProject(project)}
                onViewAll={() => navigate("/projects")}
              />
              <ProcessSection onCollaborate={(service) => openCollaborate(service)} />
              <FaqAndCtaSection onCollaborate={() => openCollaborate()} />
            </>
          )}
        </main>

        <StudioFooter
          activePath={route}
          onNavigate={navigate}
          onCollaborate={() => openCollaborate()}
          onOpenShowreel={() => setShowreelOpen(true)}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          themeMode={themeMode}
          onToggleTheme={toggleTheme}
          atmosphere={atmosphere}
        />

        <FloatingDock
          activePath={route}
          onNavigate={navigate}
          onOpenCollaborate={() => openCollaborate()}
        />

        <FollowMeRail />
        <GooeyScrollRail activePath={route} />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onStartSimilar={(category) => openCollaborate(category)}
        />

        <CollaborateModal
          open={collaborateOpen}
          initialService={collaborateService}
          onClose={() => setCollaborateOpen(false)}
        />

        <ShowreelModal
          open={showreelOpen}
          onClose={() => setShowreelOpen(false)}
          onHire={() => openCollaborate("Video Editing")}
        />
      </div>
    </MotionConfig>
  );
}

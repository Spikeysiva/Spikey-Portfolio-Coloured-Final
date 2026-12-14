import { useEffect, useState } from "react";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar, RoutePath } from "./components/Navbar";
import { FloatingDock } from "./components/FloatingDock";
import { HeroSection } from "./components/HeroSection";
import { AboutCanvasSection } from "./components/AboutCanvasSection";
import { FeaturedCarousel } from "./components/FeaturedCarousel";
import { ProcessSection } from "./components/ProcessSection";
import { FaqAndCtaSection } from "./components/FaqAndCtaSection";
import { ProjectsPage } from "./components/ProjectsPage";
import { AboutPage } from "./components/AboutPage";
import { PlaygroundPage } from "./components/PlaygroundPage";
import { CaseStudyModal, CollaborateModal, ShowreelModal } from "./components/Modals";
import { PortfolioProject } from "./data/portfolioData";
import { isSoundEnabled, playClick, setSoundEnabled } from "./utils/sound";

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

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <div className="relative min-h-screen bg-[#FFF4F7] text-[#0F0F0F] flex flex-col">
        <Navbar
          activePath={route}
          onNavigate={navigate}
          onOpenShowreel={() => setShowreelOpen(true)}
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
            <PlaygroundPage onCollaborate={() => openCollaborate()} />
          ) : (
            <>
              <HeroSection
                onCollaborate={() => openCollaborate()}
                onGoAbout={() => navigate("/about")}
                onExploreWork={() => {
                  const el = document.getElementById("featured-work");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else navigate("/projects");
                }}
                onOpenShowreel={() => setShowreelOpen(true)}
              />
              <AboutCanvasSection onGoAbout={() => navigate("/about")} />
              <FeaturedCarousel
                onOpenProject={(project) => setSelectedProject(project)}
                onViewAll={() => navigate("/projects")}
              />
              <ProcessSection onCollaborate={() => openCollaborate()} />
              <FaqAndCtaSection onCollaborate={() => openCollaborate()} />
            </>
          )}
        </main>

        {/* Mavvi-Style Dark Obsidian Footer with Acid Lime Card (video 00:32-00:34) */}
        <footer className="w-full bg-[#0F0F0F] text-[#FFFBF5] border-t border-white/10 pb-24">
          <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-white/10"
            >
              <div className="lg:col-span-7">
                <p className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-white/45">
                  END OF PAGE / START OF SOMETHING
                </p>
                <h2 className="font-display text-5xl sm:text-6xl lg:text-[68px] text-[#FFFBF5] tracking-[-0.04em] leading-none mt-3">
                  Say hello.
                </h2>
                <p className="text-sm sm:text-base text-white/65 mt-4 max-w-[44ch]">
                  Good ideas deserve good design. Let&apos;s make something worth remembering.
                </p>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                {/* Acid Lime "Good things start here." card matching video 00:33 */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openCollaborate()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openCollaborate();
                    }
                  }}
                  className="w-full max-w-[340px] rounded-2xl bg-[#DDF35B] text-[#0F0F0F] p-5 border-2 border-[#0F0F0F] rotate-[1.5deg] hover:rotate-0 transition-transform cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.12em]">
                    <span>✦ AVAILABLE FOR PROJECTS</span>
                    <span aria-hidden="true">✳</span>
                  </div>
                  <div className="font-display text-2xl sm:text-3xl tracking-tight leading-tight mt-4">
                    Good things
                    <br />
                    start here.
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#0F0F0F]/15 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]/75">
                    CHENNAI · WORLDWIDE
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
              <div className="flex items-center gap-4">
                <span className="font-display text-lg text-[#FFFBF5]">
                  spikey<span className="font-normal">✳</span>
                </span>
                <span className="font-mono-ui text-[10px] uppercase tracking-wider">
                  © 2026 SPIKEY · DESIGN IN MOTION
                </span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  data-sound-custom="true"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono-ui text-[10px] text-white/75 hover:border-[#DDF35B] hover:text-[#DDF35B] transition-colors cursor-pointer"
                >
                  {soundOn ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
                  <span>Sound {soundOn ? "On" : "Muted"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-1.5 font-mono-ui text-[10px] uppercase tracking-wider text-white/75 hover:text-[#DDF35B] transition-colors cursor-pointer"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </footer>

        <FloatingDock
          activePath={route}
          onNavigate={navigate}
          onOpenCollaborate={() => openCollaborate()}
        />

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

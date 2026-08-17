import Cover from "./components/Cover";
import { SidebarDesktop, SidebarMobile } from "./components/Sidebar";
import { Audience, Sommario, Visione } from "./components/SectionsA";
import { CasiUso, Funzionali, NonFunzionali } from "./components/SectionsB";
import { Appendici, Architettura, DocFooter, Iterazione, Roadmap, Successo } from "./components/SectionsC";
import { useRevealObserver, useScrollProgress } from "./lib/hooks";

function TopProgress() {
  const p = useScrollProgress();
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3.5px]">
      <div className="h-full bg-lime-400 transition-[width] duration-150 ease-out" style={{ width: `${p * 100}%`, boxShadow: "0 0 8px rgba(200,233,76,0.8)" }} />
    </div>
  );
}

export default function App() {
  useRevealObserver();
  return (
    <div className="min-h-screen bg-pine-950">
      <div className="noise-overlay" aria-hidden />
      <TopProgress />
      <Cover />

      <div className="relative mx-auto flex w-full max-w-[90rem] items-stretch">
        <div className="hidden w-[300px] shrink-0 lg:block">
          <SidebarDesktop />
        </div>
        <div className="min-w-0 flex-1">
          <div className="lg:hidden">
            <SidebarMobile />
          </div>

          <main className="dot-grid bg-paper-50">
            <div className="paw-grid">
              <div className="mx-auto max-w-5xl px-5 pb-4 md:px-10">
                <Sommario />
                <Visione />
                <Audience />
                <Funzionali />
                <NonFunzionali />
                <CasiUso />
                <Architettura />
                <Iterazione />
                <Successo />
                <Roadmap />
                <Appendici />
                <DocFooter />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

import pullMeSticker from "@/assets/pull-me-sticker.png";
import { navSections } from "@/data/portfolio";

const FolderTabs = () => (
  <>
    <div aria-hidden="true" className="hidden md:flex fixed right-4 lg:right-12 top-1/2 -translate-y-1/2 z-50 flex-col items-center pointer-events-none" style={{ marginTop: "-330px" }}>
      <img src={pullMeSticker} alt="" className="w-28 lg:w-32 drop-shadow-[0_8px_12px_rgba(0,0,0,0.35)]" />
    </div>
    <nav aria-label="Sections" className="hidden md:flex fixed right-10 lg:right-20 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-2" style={{ marginTop: "40px" }}>
      {navSections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`${s.color} border-[3px] border-foreground rounded-r-xl py-4 pl-10 pr-4 md:pl-12 md:pr-5 font-black uppercase text-sm tracking-wide text-foreground translate-x-2 hover:translate-x-8 transition-transform duration-300 ease-out shadow-[3px_3px_0_0_hsl(var(--foreground))] flex items-center justify-center`}
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          {s.name}
        </a>
      ))}
    </nav>
  </>
);
export default FolderTabs;

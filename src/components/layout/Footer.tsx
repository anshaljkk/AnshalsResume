import { EMAIL, GITHUB_URL, navSections } from "@/data/portfolio";

const Footer = () => (
  <footer className="border-t-[4px] border-foreground">
    <div className="px-4 md:px-8 py-12 grid md:grid-cols-2 gap-8">
      <div>
        <a href="#top" className="text-2xl font-bold uppercase tracking-tighter">ANSH<span className="bg-mint px-1">CHAUHAN</span></a>
        <p className="mt-4 text-sm text-muted-foreground">Technology, Business & Strategy. Mumbai, India.</p>
      </div>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {navSections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-sm text-muted-foreground hover:text-foreground hover:bg-lemon px-1 transition-colors">{s.name}</a></li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="border-t-[3px] border-foreground px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Ansh Chauhan</p>
      <div className="flex gap-6">
        <a href={`mailto:${EMAIL}`} className="hover:text-foreground">Email</a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
      </div>
    </div>
  </footer>
);
export default Footer;

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Mail, MapPin, Trophy } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { achievements, education, EMAIL, GITHUB_URL, leadership, projects, skills } from "@/data/portfolio";

const card = "border-[4px] border-foreground bg-card brutal-shadow hover:brutal-shadow-hover hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300";
const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay: i * 0.08 },
});

export const About = () => (
  <section id="about" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
      <SectionHeading eyebrow="About" title="Hello," outline="I'm Ansh" color="bg-mint" />
      <motion.div {...fadeUp()} className={`${card} p-6 md:p-10`}>
        <p className="text-lg md:text-2xl leading-relaxed">
          I'm a <span className="bg-lemon px-1">technology and business student</span> at St. Xavier's College, Mumbai,
          with experience in <span className="bg-mint px-1">development</span>,{" "}
          <span className="bg-peach px-1">data-driven case competitions</span> and{" "}
          <span className="bg-lavender px-1">event management</span>.
        </p>
      </motion.div>
    </div>
  </section>
);

export const Projects = () => (
  <section id="projects" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground bg-secondary">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Projects" title="Selected" outline="Work" color="bg-peach" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            {...fadeUp(i)}
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.title} – view on GitHub`}
            className={`${card} group flex flex-col p-6 md:p-8`}
          >
            <div className={`${p.color} border-[4px] border-foreground w-14 h-14 flex items-center justify-center mb-6 brutal-shadow-sm font-bold text-xl`}>
              0{i + 1}
            </div>
            <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-3">{p.title}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">{p.description}</p>
            {p.badge && (
              <span className="inline-flex items-center gap-2 self-start bg-lemon border-[3px] border-foreground px-3 py-1 text-xs font-bold uppercase mb-6">
                <Trophy className="h-4 w-4" aria-hidden="true" /> {p.badge}
              </span>
            )}
            <span className="mt-auto inline-flex items-center gap-2 font-bold uppercase text-sm">
              View on GitHub <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export const Experience = () => (
  <section id="experience" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Experience" title="Where I've" outline="Worked" color="bg-lavender" />
      <motion.div {...fadeUp()} className={`${card} p-6 md:p-10 grid md:grid-cols-[auto_1fr] gap-6 items-start`}>
        <div className="bg-lavender border-[4px] border-foreground px-4 py-2 font-bold uppercase text-sm brutal-shadow-sm">Internship</div>
        <div>
          <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Backend Development Intern</h3>
          <p className="text-lg font-bold mt-1 mb-4">Webcrowd Solutions</p>
          <p className="text-muted-foreground leading-relaxed">Worked with PHP and Python, developing backend features and fixing production bugs.</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const ListCard = ({ items, color }: { items: { a: string; b: string }[]; color: string }) => (
  <ul className="space-y-4">
    {items.map((it, i) => (
      <motion.li key={it.b} {...fadeUp(i)} className={`${card} p-5 flex flex-col sm:flex-row sm:items-center gap-3`}>
        <span className={`${color} border-[3px] border-foreground px-3 py-1 text-xs font-bold uppercase self-start shrink-0`}>{it.a}</span>
        <span className="font-bold">{it.b}</span>
      </motion.li>
    ))}
  </ul>
);

export const Achievements = () => (
  <section id="achievements" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground bg-secondary">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">
      <div>
        <SectionHeading eyebrow="Achievements" title="Wins &" outline="Contests" color="bg-lemon" />
        <ListCard color="bg-lemon" items={achievements.map((a) => ({ a: a.result, b: a.event }))} />
      </div>
      <div id="leadership" className="scroll-mt-8">
        <SectionHeading eyebrow="Leadership" title="Roles I" outline="Hold" color="bg-mint" />
        <ListCard color="bg-mint" items={leadership.map((l) => ({ a: l.role, b: l.org }))} />
      </div>
    </div>
  </section>
);

export const Skills = () => (
  <section id="skills" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Skills" title="My" outline="Toolkit" color="bg-peach" />
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {skills.map((s, i) => (
          <motion.div key={s.group} {...fadeUp(i)} className={`${card} p-6 md:p-8`}>
            <h3 className={`inline-block ${s.color} border-[3px] border-foreground px-3 py-1 text-lg font-bold uppercase mb-6`}>{s.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="border-[3px] border-foreground px-3 py-1 text-sm font-bold hover:bg-lemon hover:-translate-y-0.5 transition-all">{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Education = () => (
  <section id="education" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground bg-secondary">
    <div className="max-w-6xl mx-auto">
      <SectionHeading eyebrow="Education" title="Where I" outline="Study" color="bg-lavender" />
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {education.map((e, i) => (
          <motion.div key={e.degree} {...fadeUp(i)} className={`${card} p-6 md:p-8`}>
            <div className={`${e.color} border-[4px] border-foreground h-3 mb-6`} />
            <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-2">{e.degree}</h3>
            <p className="text-muted-foreground">{e.school}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Contact = () => {
  const links = [
    { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, color: "bg-mint" },
    { icon: Github, label: "GitHub", value: "github.com/anshaljkk", href: GITHUB_URL, color: "bg-peach" },
    { icon: MapPin, label: "Location", value: "Mumbai, India", color: "bg-lemon" },
  ];
  return (
    <section id="contact" className="scroll-mt-8 py-20 md:py-28 px-4 md:px-8 border-t-[4px] border-foreground">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Contact" title="Let's" outline="Talk" color="bg-mint" />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {links.map((l, i) => {
            const inner = (
              <>
                <div className={`${l.color} border-[4px] border-foreground w-14 h-14 flex items-center justify-center mb-5 brutal-shadow-sm`}>
                  <l.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] mb-2">{l.label}</p>
                <p className="font-bold break-all">{l.value}</p>
              </>
            );
            return l.href ? (
              <motion.a key={l.label} {...fadeUp(i)} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`${card} block p-6 md:p-8`}>{inner}</motion.a>
            ) : (
              <motion.div key={l.label} {...fadeUp(i)} className={`${card} p-6 md:p-8`}>{inner}</motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

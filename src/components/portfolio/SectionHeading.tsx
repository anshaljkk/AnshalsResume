import { motion } from "framer-motion";

interface Props { eyebrow: string; title: string; outline?: string; color?: string }

const SectionHeading = ({ eyebrow, title, outline, color = "bg-lemon" }: Props) => (
  <div className="mb-12 md:mb-16">
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`inline-block ${color} border-[4px] border-foreground px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] rotate-[-2deg] brutal-shadow-sm mb-6`}
    >
      {eyebrow}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight"
    >
      {title}
      {outline && (<><br /><span className="text-stroke">{outline}</span></>)}
    </motion.h2>
  </div>
);

export default SectionHeading;

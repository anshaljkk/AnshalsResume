import { motion } from "framer-motion";
import { Gem, Truck, Leaf, Heart } from "lucide-react";

const benefits = [
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Crafted with the finest materials for lasting durability",
    color: "bg-mint",
    rotation: -2,
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Free delivery on orders over $50, arrives in 3-5 days",
    color: "bg-peach",
    rotation: 1.5,
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Sustainable practices and recyclable packaging",
    color: "bg-lavender",
    rotation: -1,
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every piece designed with passion and attention to detail",
    color: "bg-lemon",
    rotation: 2,
  },
];

const Benefits = () => {
  return (
    <section className="py-20 md:py-32 px-4 md:px-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div 
        className="absolute top-20 left-10 w-24 h-24 bg-mint/30 border-[4px] border-foreground rotate-12 -z-10"
        animate={{ rotate: [12, 20, 12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-32 h-32 bg-peach/30 border-[4px] border-foreground -rotate-6 -z-10"
        animate={{ rotate: [-6, -15, -6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/4 w-16 h-16 bg-lavender/40 border-[4px] border-foreground rotate-45 -z-10 hidden lg:block"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Big bold header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-lemon border-[4px] border-foreground px-6 py-2 text-xs font-bold uppercase tracking-[0.3em] rotate-[-2deg] brutal-shadow-sm mb-6"
          >
            The Good Stuff
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-none tracking-tight"
          >
            Why Choose
            <br />
            <span className="text-stroke">Us?</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: benefit.rotation }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
              whileHover={{ 
                y: -12, 
                rotate: 0,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <div className="border-[4px] border-foreground brutal-shadow hover:brutal-shadow-hover bg-card p-6 md:p-8 h-full transition-all duration-300">
                <motion.div
                  className={`${benefit.color} border-[4px] border-foreground w-20 h-20 flex items-center justify-center mb-6 brutal-shadow-sm`}
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <benefit.icon className="w-10 h-10 text-foreground" strokeWidth={2.5} />
                </motion.div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-3 uppercase tracking-tight">
                  {benefit.title}
                </h3>
                
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {benefit.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom accent bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 md:mt-24 h-4 bg-foreground origin-left"
        />
      </div>
    </section>
  );
};

export default Benefits;

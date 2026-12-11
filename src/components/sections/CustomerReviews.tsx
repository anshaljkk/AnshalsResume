import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Alex M.",
    rating: 5,
    text: "ABSOLUTELY OBSESSED. The quality is insane and shipping was lightning fast.",
    accent: "bg-peach",
    rotate: "rotate-[-2deg]",
  },
  {
    id: 2,
    name: "Jordan K.",
    rating: 5,
    text: "Finally found a brand that gets it. Bold designs, no BS. Will buy again.",
    accent: "bg-mint",
    rotate: "rotate-[1deg]",
  },
  {
    id: 3,
    name: "Sam T.",
    rating: 5,
    text: "The hoodie is my new favorite thing. Wear it literally every day now.",
    accent: "bg-lavender",
    rotate: "rotate-[-1deg]",
  },
  {
    id: 4,
    name: "Riley P.",
    rating: 5,
    text: "Bought the sticker pack first. Now I own half the store. Help.",
    accent: "bg-lemon",
    rotate: "rotate-[2deg]",
  },
];

const CustomerReviews = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-foreground" />
      
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block bg-foreground text-background px-4 py-2 rotate-[-1deg] mb-4">
            <span className="font-mono text-sm uppercase tracking-widest">Real Talk</span>
          </div>
          <h2 className="font-mono text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight">
            WHAT PEOPLE
            <br />
            <span className="text-stroke">ARE SAYING</span>
          </h2>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={`${review.rotate} hover:rotate-0 transition-transform duration-300`}
            >
              <div className={`${review.accent} border-4 border-foreground p-6 md:p-8 relative`}>
                {/* Shadow */}
                <div className="absolute inset-0 bg-foreground translate-x-2 translate-y-2 -z-10" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-foreground text-foreground"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-mono text-lg md:text-xl font-bold mb-6 leading-tight">
                  "{review.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center font-mono font-black text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-mono font-bold uppercase">{review.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="font-mono text-xl md:text-2xl font-black uppercase">
            Join <span className="bg-mint px-2">10,000+</span> happy customers
          </p>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;

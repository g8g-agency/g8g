import { motion } from "framer-motion";

const BrandMarquee = () => {
  const brands = [
    { name: "Google", logo: "/brands/google.png" },
    { name: "Microsoft", logo: "/brands/microsoft.png" },
    { name: "Amazon", logo: "/brands/amazon.png" },
    { name: "Apple", logo: "/brands/apple.png" },
    { name: "Meta", logo: "/brands/meta.png" },
    { name: "Netflix", logo: "/brands/netflix.png" },
    { name: "Spotify", logo: "/brands/spotify.png" },
    { name: "Airbnb", logo: "/brands/airbnb.png" },
  ];

  return (
    <div className="w-full overflow-hidden bg-white py-24 border-y border-zinc-200 relative z-10">
      <div className="relative flex">
        <motion.div
          className="flex gap-16 pr-16"
          animate={{
            x: [0, -1920],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {[...brands, ...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[160px] h-24 px-8 rounded-2xl bg-white border border-zinc-200 transition-all duration-300 ease-out hover:bg-zinc-50 hover:border-zinc-300 hover:shadow-lg"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-12 w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default BrandMarquee;

import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  const innovatorImages = ["/images/hero1.jpg", "/images/hero2.jpg"];

  const challengeImages = ["/images/hero3.jpg", "/images/hero4.jpeg"];
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, rgba(255,107,53,0.02) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center md:text-left z-10"
        >
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-10">
            <span className="text-primary font-medium">AfriFoundry </span>{" "}
            Empower Africa's Innovators
          </h1>

          <p className="text-xl md:text-2xl text-secondary opacity-80 mb-8">
            Bridge ideas to impact with D.R.E.A.M.
          </p>

          <Link to="join" smooth duration={500}>
            <button className="px-8 py-4 bg-primary text-white rounded-full text-lg font-medium hover:shadow-warm transition-all duration-300 hover:-translate-y-1 hover:scale-105">
              Ready to Build?
            </button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-soft"
          >
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop
              className="h-80"
            >
              {innovatorImages.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt="African innovators at work"
                    className="w-full h-full object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl overflow-hidden shadow-soft mt-12"
          >
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              autoplay={{ delay: 5500, disableOnInteraction: false }}
              loop
              className="h-80"
            >
              {challengeImages.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt="Community challenges"
                    className="w-full h-full object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-white clip-wave-top"></div>
    </section>
  );
}

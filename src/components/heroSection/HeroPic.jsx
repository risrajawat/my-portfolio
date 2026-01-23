import React from "react";
import { PiHexagonThin } from "react-icons/pi";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/varients";

const HeroPic = () => {
  return (
    <motion.div
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="relative flex items-center justify-center w-[500px] h-[500px] sm:w-[400px] sm:h-[400px]"
    >
      {/* Rotating Hexagon */}
      <PiHexagonThin className="absolute inset-0 w-full h-full text-cyan blur-md animate-[spin_20s_linear_infinite]" />

      {/* Image inside hexagon */}
      <div
        className="w-[85%] h-[85%] flex items-center justify-center"
        style={{
          clipPath:
            "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
        }}
      >
        <img
          src="/images/rishabh1.png"
          alt="Rishabh Singh"
          className="w-full h-full object-contain scale-[0.95]"
        />
      </div>
    </motion.div>
  );
};

export default HeroPic;

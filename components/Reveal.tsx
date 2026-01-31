"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay: number;
}

export const Reveal = ({ children, delay }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: delay }}
    >
      {children}
    </motion.div>
  );
};

"use client";

import { motion } from "framer-motion";

export function Products() {
  return (
    <section id="products" className="py-24 md:py-48 relative border-t border-brand-border bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-1/4"
          >
            <div className="text-[11px] font-semibold tracking-[0.25em] uppercase block pt-2">
              <span className="text-metallic">05</span>
              <span className="text-brand-text-muted mx-1">/</span>
              <span className="text-brand-ivory">PRODUCTS</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:w-3/4"
          >
            <h2 className="text-3xl md:text-5xl lg:text-[4rem] font-medium tracking-tight text-brand-text leading-[1.05] mb-8">
              Products built<br className="hidden md:block"/> with intelligence at the core.
            </h2>
            <p className="text-xl md:text-2xl text-brand-text-secondary font-light leading-relaxed max-w-2xl">
              We build AI-powered products designed to turn complex ideas into useful, intuitive experiences.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

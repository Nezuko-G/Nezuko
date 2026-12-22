"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/marketing/section";
import { TestimonialCard } from "@/components/marketing/testimonial-card";

export default function TestimonialsSection() {
  const t = useTranslations("landing.testimonials");

  const testimonials = [
    { id: "1", ...t.raw("items.1"), img: "/team/nagy.png" },
    { id: "2", ...t.raw("items.2"), img: "/team/naguib.png" },
    { id: "3", ...t.raw("items.3"), img: "/team/selim.png" },
  ];

  return (
    <Section tone="muted" spacing="lg">
      <SectionHeader
        title={t("title")}
        description={t("subtitle")}
        className="mb-12 md:mb-16"
        titleClassName="text-display-sm md:text-display-lg"
        descriptionClassName="text-lg md:text-xl"
      />

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <TestimonialCard
              quote={item.quote}
              name={item.name}
              role={item.role}
              company={item.company}
              avatar={item.img}
              className="min-h-100"
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

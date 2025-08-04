// app/how-it-works/StepCard.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface StepCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

export default function StepCard({ icon, title, description, index }: StepCardProps) {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="w-16 h-16 mb-4">
        <Image src={icon} alt={title} width={64} height={64} />
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500 mt-2">{description}</p>
    </motion.div>
  );
}

// app/subjects/SubjectCard.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface SubjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function SubjectCard({ title, description, image, link }: SubjectCardProps) {
  return (
    <motion.div
      className="bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 transition-transform"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={link}>
        <div className="relative h-40 w-full">
          <Image src={image} alt={title} layout="fill" objectFit="cover" />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

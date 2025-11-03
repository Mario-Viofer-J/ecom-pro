import { Card } from './ui/card';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface CategoryCardProps {
  name: string;
  image: string;
  itemCount: number;
}

export function CategoryCard({ name, image, itemCount }: CategoryCardProps) {
  return (
    <Link to={`/products?category=${name}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-shadow duration-300">
          <div className="aspect-square overflow-hidden bg-gray-100 relative">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <motion.div
              initial={{ opacity: 0.9 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6"
            >
              <h3 className="text-white mb-1">{name}</h3>
              <p className="text-white/90 text-sm">{itemCount} items</p>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}

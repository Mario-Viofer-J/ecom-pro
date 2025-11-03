import { ShoppingCart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner@2.0.3';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
}

export function ProductCard({ id, name, price, image, rating, reviews }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ id, name, price, image });
    toast.success('Added to cart!');
  };

  return (
    <Link to={`/product/${id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
          <div className="aspect-square overflow-hidden bg-gray-100">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <CardContent className="p-4">
            <h3 className="mb-2 line-clamp-1">{name}</h3>
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm ml-1">{rating}</span>
              </div>
              <span className="text-sm text-gray-500 ml-2">({reviews})</span>
            </div>
            <p className="text-[#2767fa]">${price.toFixed(2)}</p>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button
              onClick={handleAddToCart}
              className="w-full bg-[#2767fa] hover:bg-[#1a4db8] hover:scale-105 transition-transform"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </Link>
  );
}

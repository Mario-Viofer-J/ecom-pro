import { CategoryCard } from '../CategoryCard';
import { products } from '../../data/mockData';

export function CategoriesPage() {
  const categories = [
    { 
      name: 'Men', 
      image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjIxNTc1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Men').length
    },
    { 
      name: 'Women', 
      image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbnMlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjIxNTc1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Women').length
    },
    { 
      name: 'Electronics', 
      image: 'https://images.unsplash.com/photo-1717295248494-937c3a5655b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzYyMDQzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Electronics').length
    },
    { 
      name: 'Accessories', 
      image: 'https://images.unsplash.com/photo-1580139706250-bf6c93772b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd2F0Y2h8ZW58MXx8fHwxNzYyMDkwMDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Accessories').length
    },
    { 
      name: 'Sports', 
      image: 'https://images.unsplash.com/photo-1602211844066-d3bb556e983b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYyMDc1NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Sports').length
    },
    { 
      name: 'Beauty', 
      image: 'https://images.unsplash.com/photo-1602260395251-0fe691861b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzYyMTE4NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Beauty').length
    },
    { 
      name: 'Home', 
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzYyMDk4OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Home').length
    },
    { 
      name: 'Kids', 
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwdG95c3xlbnwxfHx8fDE3NjIwNjk2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Kids').length
    },
    { 
      name: 'Jewelry', 
      image: 'https://images.unsplash.com/photo-1668718003259-650efe62fbca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzYyMTE4OTUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: products.filter(p => p.category === 'Jewelry').length
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="mb-4">Shop by Category</h1>
        <p className="text-gray-600 text-lg">
          Explore our wide range of categories and find exactly what you're looking for
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map(category => (
          <CategoryCard
            key={category.name}
            name={category.name}
            image={category.image}
            itemCount={category.itemCount}
          />
        ))}
      </div>
    </div>
  );
}

'use client';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SideBar from '@/components/SideBar';
import { ChevronRight, Heart, Home, Star } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import React, { useMemo, useState } from 'react';

export default function ProductCategory() {
    const { id } = useParams(); // ✅ correct param
    const slug = id.toLowerCase()
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    const router = useRouter();

    const [cartCount, setCartCount] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    /* ================= DATA ================= */
    const categories = [
        { name: 'Pain Relief', icon: '💊', count: 45 },
        { name: 'Vitamins & Supplements', icon: '🧴', count: 120 },
        { name: 'Cold & Flu', icon: '🤧', count: 38 },
        { name: 'First Aid', icon: '🩹', count: 52 },
        { name: 'Personal Care', icon: '🧼', count: 89 },
        { name: 'Baby Care', icon: '👶', count: 67 },
        { name: 'Diabetes Care', icon: '💉', count: 34 },
        { name: 'Heart Health', icon: '❤️', count: 28 },
        { name: 'Digestive Health', icon: '🫀', count: 41 },
        { name: 'Eye Care', icon: '👁️', count: 25 }
    ];

  const allProducts = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      category: 'Pain Relief',
      price: 5.99,
      originalPrice: 8.99,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 234,
      discount: '33% OFF',
      inStock: true
    },
    {
      id: 2,
      name: 'Vitamin D3 1000 IU',
      category: 'Vitamins & Supplements',
      price: 12.99,
      originalPrice: 16.99,
      image: 'https://images.unsplash.com/photo-1550572017-4845a78b5f2f?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 456,
      discount: '24% OFF',
      inStock: true
    },
    {
      id: 3,
      name: 'Digital Thermometer',
      category: 'First Aid',
      price: 15.99,
      originalPrice: 22.99,
      image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 189,
      discount: '30% OFF',
      inStock: true
    },
    {
      id: 4,
      name: 'Antiseptic Cream',
      category: 'First Aid',
      price: 7.99,
      originalPrice: 10.99,
      image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=300&fit=crop',
      rating: 4.4,
      reviews: 312,
      discount: '27% OFF',
      inStock: true
    },
    {
      id: 5,
      name: 'Omega-3 Fish Oil',
      category: 'Vitamins & Supplements',
      price: 18.99,
      originalPrice: 24.99,
      image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 523,
      discount: '24% OFF',
      inStock: true
    },
    {
      id: 6,
      name: 'Blood Pressure Monitor',
      category: 'Heart Health',
      price: 45.99,
      originalPrice: 65.99,
      image: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 678,
      discount: '30% OFF',
      inStock: true
    },
    {
      id: 7,
      name: 'Multivitamin Tablets',
      category: 'Vitamins & Supplements',
      price: 14.99,
      originalPrice: 19.99,
      image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 401,
      discount: '25% OFF',
      inStock: true
    },
    {
      id: 8,
      name: 'Hand Sanitizer 500ml',
      category: 'Personal Care',
      price: 6.99,
      originalPrice: 9.99,
      image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=400&h=300&fit=crop',
      rating: 4.3,
      reviews: 289,
      discount: '30% OFF',
      inStock: true
    },
    {
      id: 9,
      name: 'Ibuprofen 400mg',
      category: 'Pain Relief',
      price: 8.99,
      originalPrice: 12.99,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 356,
      discount: '31% OFF',
      inStock: true
    },
    {
      id: 10,
      name: 'Vitamin C 1000mg',
      category: 'Vitamins & Supplements',
      price: 11.99,
      originalPrice: 15.99,
      image: 'https://images.unsplash.com/photo-1618677831129-4cc59a96e4c7?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 512,
      discount: '25% OFF',
      inStock: true
    },
    {
      id: 11,
      name: 'First Aid Kit Complete',
      category: 'First Aid',
      price: 29.99,
      originalPrice: 44.99,
      image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 267,
      discount: '33% OFF',
      inStock: true
    },
    {
      id: 12,
      name: 'Baby Lotion 200ml',
      category: 'Baby Care',
      price: 9.99,
      originalPrice: 13.99,
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 198,
      discount: '29% OFF',
      inStock: true
    },
    {
      id: 13,
      name: 'Cold Relief Syrup',
      category: 'Cold & Flu',
      price: 8.49,
      originalPrice: 11.99,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop',
      rating: 4.4,
      reviews: 276,
      discount: '29% OFF',
      inStock: true
    },
    {
      id: 14,
      name: 'Glucose Meter Kit',
      category: 'Diabetes Care',
      price: 39.99,
      originalPrice: 59.99,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 445,
      discount: '33% OFF',
      inStock: true
    },
    {
      id: 15,
      name: 'Eye Drops Lubricant',
      category: 'Eye Care',
      price: 7.49,
      originalPrice: 9.99,
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 187,
      discount: '25% OFF',
      inStock: true
    }
  ];

    /* ================= LOGIC ================= */

    const selectedCategory = useMemo(() => {
        return categories.find(
            c => c.name.toLowerCase()
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') === slug
        );
    }, [slug]);

    const filteredProducts = useMemo(() => {
        return allProducts.filter(
            p => p.category.toLowerCase()
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') === slug
        );
    }, [slug]);

    const navigateToHome = () => router.push('/');

    const addToCart = () => setCartCount(prev => prev + 1);

    /* ================= UI ================= */

    return (
        <div className="min-h-screen bg-gray-50">
            <Header
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                cartCount={cartCount}
            />

            <div className="container-fluid mx-auto px-4 py-6">
                <div className="flex gap-6 items-start">

                    <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                    <main className="flex-1">

                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                            <button
                                onClick={navigateToHome}
                                className="flex items-center gap-1 hover:text-teal-600"
                            >
                                <Home size={16} />
                                Home
                            </button>
                            <ChevronRight size={16} />
                            <span className="text-gray-800 font-semibold">
                                {selectedCategory?.name}
                            </span>
                        </div>

                        {/* Category Header */}
                        <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-lg p-8 mb-6 text-white">
                            <div className="flex items-center gap-4">
                                <div className="text-6xl">{selectedCategory?.icon}</div>
                                <div>
                                    <h1 className="text-4xl font-bold mb-2">
                                        {selectedCategory?.name}
                                    </h1>
                                    <p className="text-teal-100">
                                        Explore our wide range of {selectedCategory?.name} products
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Products Header */}
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {selectedCategory?.name}
                                <span className="text-sm text-gray-500 ml-2">
                                    ({filteredProducts.length} items)
                                </span>
                            </h2>
                        </div>

                        {/* Products Grid */}
                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg shadow-md py-3">
                                No products found.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredProducts.map(product => (
                                    <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                        <img src={product.image} className="w-full h-48 object-cover" />

                                        <div className="p-4">
                                            <h3 className="font-semibold">{product.name}</h3>

                                            <div className="flex gap-1 my-2">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={14}
                                                        className={i < Math.floor(product.rating)
                                                            ? 'fill-yellow-400 text-yellow-400'
                                                            : 'text-gray-300'}
                                                    />
                                                ))}
                                            </div>

                                            <div className="flex gap-2 mb-3">
                                                <span className="font-bold">${product.price}</span>
                                                <span className="line-through text-gray-400">${product.originalPrice}</span>
                                            </div>

                                            <button
                                                onClick={addToCart}
                                                className="w-full bg-teal-600 text-white py-2 rounded-lg"
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <Footer />
        </div>
    );
}

import React, { useState, useContext } from 'react';
import { ShoppingCart, Search, Star, ShieldCheck, Plus, CheckCircle2, Filter } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function StorePage() {
  const { cart, addToCart } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);

  const products = [
    {
      id: 1,
      name: 'StudentCare Official Hoodie (Midnight Black)',
      category: 'Apparel',
      price: 999,
      rating: 4.8,
      reviews: 142,
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=80',
      badge: 'Bestseller'
    },
    {
      id: 2,
      name: 'Advanced Engineering Calculator (Casio FX-991ES)',
      category: 'Stationery',
      price: 1299,
      rating: 4.9,
      reviews: 210,
      image: 'https://images.unsplash.com/photo-1594980599077-4509d73d7494?auto=format&fit=crop&w=500&q=80',
      badge: 'Academic Essential'
    },
    {
      id: 3,
      name: 'Ergonomic Laptop Stand & Desk Riser',
      category: 'Electronics',
      price: 799,
      rating: 4.7,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80',
      badge: 'Popular'
    },
    {
      id: 4,
      name: 'StudentCare Minimalist Cotton T-Shirt (Purple)',
      category: 'Apparel',
      price: 499,
      rating: 4.6,
      reviews: 85,
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80',
      badge: 'New Launch'
    },
    {
      id: 5,
      name: 'Noise-Cancelling Wired Study Earphones with Mic',
      category: 'Electronics',
      price: 649,
      rating: 4.5,
      reviews: 115,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
      badge: 'Sale'
    },
    {
      id: 6,
      name: 'A5 Grid Notebook & Gel Pen Precision Set',
      category: 'Stationery',
      price: 299,
      rating: 4.9,
      reviews: 320,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80',
      badge: 'Must Have'
    }
  ];

  const categories = ['All', 'Apparel', 'Electronics', 'Stationery'];

  const filteredProducts = products.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🛍️ Official Campus Store
          </span>
          <h2 className="text-3xl font-black tracking-tight">Merchandise, Gadgets & Essentials</h2>
          <p className="text-purple-100 text-sm max-w-xl">Get verified university merch, lab tools, and electronics delivered directly to your hostel room with zero delivery fees.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center gap-4 shrink-0">
          <ShoppingCart className="w-8 h-8 text-purple-200" />
          <div>
            <span className="text-[10px] uppercase font-bold text-purple-200">Cart Total Items</span>
            <h4 className="text-xl font-black">{cart.reduce((t, i) => t + (i.qty || 1), 0)} Items</h4>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search hoodies, calculators, stationery, earphones..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${selectedCategory === cat ? 'bg-purple-600 text-white shadow-md shadow-purple-100' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div>
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                  {product.badge}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-purple-600 bg-purple-50 px-2.5 py-1 rounded-lg">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400 text-[10px]">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-black text-slate-900 text-base leading-snug">{product.name}</h3>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Price</span>
                <span className="text-lg font-black text-slate-900">₹{product.price}</span>
              </div>
              
              <button 
                onClick={() => handleAddToCart(product)}
                className={`px-5 py-3 rounded-2xl text-xs font-bold transition flex items-center gap-2 ${addedId === product.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-100'}`}>
                {addedId === product.id ? <><CheckCircle2 className="w-4 h-4" /> Added to Cart</> : <><Plus className="w-4 h-4" /> Add to Cart</>}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
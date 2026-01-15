import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ShoppingCart, Heart, Star, Compare, Eye, 
  TrendingUp, Package, Tag, Clock, Shield, ChevronDown,
  Grid, List, SlidersHorizontal
} from 'lucide-react';

const generateProducts = () => {
  const categories = ['E-books', 'Software Tools', 'Templates', 'Courses', 'Plugins', 'Themes', 'Frameworks', 'Libraries'];
  const names = [
    'Micro-Frontend Mastery Guide', 'Zero Trust Security Toolkit', 'React Micro-App Template',
    'Cloud Security Best Practices', 'Advanced API Security Handbook', 'DevOps Security Masterclass',
    'Kubernetes Security Scanner', 'Authentication Module Pro', 'Frontend Performance Optimizer',
    'React Component Library', 'Vue.js Admin Template', 'Angular Dashboard Framework'
  ];
  
  return Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `${names[i % names.length]} ${Math.floor(i / names.length) + 1}`,
    category: categories[i % categories.length],
    price: (Math.random() * 500 + 10).toFixed(2),
    originalPrice: (Math.random() * 600 + 50).toFixed(2),
    imageUrl: `https://picsum.photos/id/${1000 + i}/400/300`,
    description: `Professional-grade solution for modern web development. This product includes comprehensive documentation, lifetime updates, and premium support.`,
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 1000) + 10,
    inStock: Math.random() > 0.2,
    featured: Math.random() > 0.8,
    trending: Math.random() > 0.7,
    discount: Math.random() > 0.5 ? Math.floor(Math.random() * 30 + 10) : 0,
    sales: Math.floor(Math.random() * 10000) + 100,
  }));
};

const ShopApp = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('featured');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [quickView, setQuickView] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      // await new Promise(resolve => setTimeout(resolve, 1500)); // Artificial delay commented out
      const allProducts = generateProducts();
      setProducts(allProducts);
      setFilteredProducts(allProducts);
      setLoading(false);
    };

    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case 'price-high':
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case 'rating':
        filtered.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'sales':
        filtered.sort((a, b) => b.sales - a.sales);
        break;
      default:
        filtered.sort((a, b) => b.featured - a.featured);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, priceRange, sortBy]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.find(item => item.id === product.id)
        ? prev.filter(item => item.id !== product.id)
        : [...prev, product]
    );
  };

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const pageStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom right, #f0fdf4, #ffffff, #f0f9ff)'
  };

  const headerStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid #e5e7eb',
    position: 'sticky',
    top: 0,
    zIndex: 40
  };

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '32px 16px'
  };

  const searchStyle = {
    position: 'relative',
    marginBottom: '16px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px 12px 44px',
    border: '1px solid #d1d5db',
    borderRadius: '12px',
    fontSize: '18px',
    outline: 'none'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: viewMode === 'grid' 
      ? 'repeat(auto-fit, minmax(280px, 1fr))' 
      : '1fr',
    gap: '24px'
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
    transition: 'all 0.3s'
  };

  const buttonStyle = {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s'
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
          <div style={{ textAlign: 'center' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              style={{
                width: '64px',
                height: '64px',
                border: '4px solid #3b82f6',
                borderTop: '4px solid transparent',
                borderRadius: '50%',
                margin: '0 auto 16px'
              }}
            />
            <p style={{ fontSize: '18px', fontWeight: '500', color: '#374151' }}>Loading amazing products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Package style={{ width: '32px', height: '32px', color: '#3b82f6' }} />
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827' }}>Shop Micro-Frontend</span>
              </div>
              
              <div style={{ display: 'none', md: { display: 'flex' }, gap: '24px' }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>{filteredProducts.length} Products</span>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>{cart.reduce((sum, item) => sum + item.quantity, 0)} in Cart</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={() => setShowFilters(!showFilters)}
                style={{ ...buttonStyle, padding: '8px' }}
              >
                <SlidersHorizontal size={20} />
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#f3f4f6', borderRadius: '8px', padding: '4px' }}>
                <button
                  onClick={() => setViewMode('grid')}
                  style={{ 
                    ...buttonStyle, 
                    padding: '6px',
                    backgroundColor: viewMode === 'grid' ? 'white' : 'transparent',
                    boxShadow: viewMode === 'grid' ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none'
                  }}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  style={{ 
                    ...buttonStyle, 
                    padding: '6px',
                    backgroundColor: viewMode === 'list' ? 'white' : 'transparent',
                    boxShadow: viewMode === 'list' ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none'
                  }}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div style={containerStyle}>
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{ marginBottom: '32px' }}
        >
          <div style={searchStyle}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={inputStyle}
            />
          </div>
        </motion.div>

        <motion.div layout style={gridStyle}>
          <AnimatePresence>
            {filteredProducts.slice(0, 50).map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                style={cardStyle}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{ height: '128px', width: '100%', objectCover: 'cover' }}
                  />
                  {product.discount > 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}>
                      -{product.discount}%
                    </div>
                  )}
                  {product.featured && (
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      backgroundColor: '#f59e0b',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <Star size={12} style={{ marginRight: '4px' }} />
                      Featured
                    </div>
                  )}
                </div>

                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#3b82f6', textTransform: 'uppercase' }}>
                      {product.category}
                    </span>
                    <button
                      onClick={() => toggleWishlist(product)}
                      style={{ padding: '4px', borderRadius: '4px', border: 'none', background: 'none', cursor: 'pointer' }}
                    >
                      <Heart
                        size={16}
                        style={{ 
                          color: wishlist.find(item => item.id === product.id) ? '#ef4444' : '#9ca3af',
                          fill: wishlist.find(item => item.id === product.id) ? '#ef4444' : 'none'
                        }}
                      />
                    </button>
                  </div>

                  <h3 style={{ fontWeight: 'bold', fontSize: '18px', color: '#111827', marginBottom: '8px' }}>
                    {product.name}
                  </h3>
                  
                  <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px' }}>
                    {product.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          style={{ 
                            color: i < Math.floor(product.rating) ? '#f59e0b' : '#d1d5db',
                            fill: i < Math.floor(product.rating) ? '#f59e0b' : 'none'
                          }}
                        />
                      ))}
                    </div>
                    <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '8px' }}>
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827' }}>
                        ${product.price}
                      </span>
                      {product.discount > 0 && (
                        <span style={{ fontSize: '14px', color: '#6b7280', textDecoration: 'line-through' }}>
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      {product.sales} sold
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                      style={{
                        flex: 1,
                        padding: '8px 16px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        cursor: product.inStock ? 'pointer' : 'not-allowed',
                        backgroundColor: product.inStock ? '#3b82f6' : '#f3f4f6',
                        color: product.inStock ? 'white' : '#6b7280'
                      }}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </motion.button>
                    
                    <button
                      onClick={() => setQuickView(product)}
                      style={{
                        padding: '8px',
                        borderRadius: '8px',
                        border: '1px solid #d1d5db',
                        backgroundColor: 'transparent',
                        cursor: 'pointer'
                      }}
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default ShopApp;
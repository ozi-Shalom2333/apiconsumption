import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/products/categories'),
          axios.get('https://fakestoreapi.com/products')
        ]);
        setCategories(catRes.data);
        setAllProducts(prodRes.data);
        setDisplayedProducts(prodRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleShowAll = () => {
    setDisplayedProducts(allProducts);
    setActiveCategory('all');
  };

  const handleCategoryClick = (category) => {
    const filtered = allProducts.filter(product => product.category === category);
    setDisplayedProducts(filtered);
    setActiveCategory(category);
  };

  return (
    <div className="container">
      <h1>🛒 Product Store</h1>

      <div className="categories">
        <button 
          onClick={handleShowAll} 
          className={activeCategory === 'all' ? 'active' : ''}
        >
          Show All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={activeCategory === category ? 'active' : ''}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loader">Loading products...</div>
      ) : displayedProducts.length === 0 ? (
        <p className="empty-state">No products found.</p>
      ) : (
        <div className="products">
          {displayedProducts.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="price">${product.price.toFixed(2)}</p>
              <button className="cart-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      )}n 
    </div>
  );
}

export default App;

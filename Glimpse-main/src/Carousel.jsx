import { useState } from 'react';
import { Container, Navbar, Nav, Badge, Row, Col } from 'react-bootstrap';
import { Cart, Shop, House, BoxSeam, Telephone } from 'react-bootstrap-icons';
import ProductCard from './components/ProductCard';
import Carouselc from './components/Carouselc';
import CartModal from './components/CartModal';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  // Sample product data
  const products = [
    { id: 1, name: 'Fresh Apples', category: 'fruits', price: 3.99, unit: 'per kg', image: '🍎', rating: 4.5, discount: 10 },
    { id: 2, name: 'Organic Bananas', category: 'fruits', price: 2.49, unit: 'per bunch', image: '🍌', rating: 4.3 },
    { id: 3, name: 'Whole Milk', category: 'dairy', price: 4.29, unit: '1 gallon', image: '🥛', rating: 4.7 },
    { id: 4, name: 'Cheddar Cheese', category: 'dairy', price: 5.99, unit: 'per lb', image: '🧀', rating: 4.6 },
    { id: 5, name: 'Sourdough Bread', category: 'bakery', price: 3.49, unit: 'per loaf', image: '🍞', rating: 4.4 },
    { id: 6, name: 'Croissants', category: 'bakery', price: 4.99, unit: '4 pack', image: '🥐', rating: 4.8 },
    { id: 7, name: 'Chicken Breast', category: 'meat', price: 8.99, unit: 'per lb', image: '🍗', rating: 4.5, discount: 15 },
    { id: 8, name: 'Ground Beef', category: 'meat', price: 6.49, unit: 'per lb', image: '🥩', rating: 4.2 },
    { id: 9, name: 'Salmon Fillet', category: 'meat', price: 12.99, unit: 'per lb', image: '🐟', rating: 4.7 },
    { id: 10, name: 'Orange Juice', category: 'beverages', price: 3.99, unit: '1/2 gallon', image: '🧃', rating: 4.4 },
    { id: 11, name: 'Sparkling Water', category: 'beverages', price: 5.99, unit: '12 pack', image: '💧', rating: 4.3 },
    { id: 12, name: 'Potato Chips', category: 'snacks', price: 2.99, unit: 'per bag', image: '🥔', rating: 4.1 },
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: <Shop /> },
    { id: 'fruits', name: 'Fruits & Veg', icon: '🍎' },
    { id: 'dairy', name: 'Dairy', icon: '🥛' },
    { id: 'bakery', name: 'Bakery', icon: '🍞' },
    { id: 'meat', name: 'Meat & Fish', icon: '🥩' },
    { id: 'beverages', name: 'Beverages', icon: '🧃' },
    { id: 'snacks', name: 'Snacks', icon: '🍿' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      {/* Navigation */}
      <Navbar bg="success" variant="dark" expand="lg" sticky="top" className="shadow">
        <Container>
          <Navbar.Brand href="#" className="fw-bold fs-3">
            <BoxSeam className="me-2" />
            FreshMart
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#" active><House className="me-1" /> Home</Nav.Link>
              <Nav.Link href="#products"><Shop className="me-1" /> Products</Nav.Link>
              <Nav.Link href="#contact"><Telephone className="me-1" /> Contact</Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link onClick={() => setShowCart(true)} className="position-relative">
                <Cart size={24} />
                {cartCount > 0 && (
                  <Badge bg="danger" pill className="cart-badge">
                    {cartCount}
                  </Badge>
                )}
                <span className="ms-2">${cartTotal.toFixed(2)}</span>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Carousel */}
      <Carouselc />

      {/* Main Content */}
      <Container className="py-5" id="products">
        {/* Categories */}
        <Row className="mb-4">
          <Col>
            <h2 className="text-center mb-4 fw-bold text-success">Shop by Category</h2>
            <div className="category-scroll d-flex gap-3 overflow-auto pb-3 justify-content-center flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="category-icon">{cat.icon}</span>
                  <span className="category-name">{cat.name}</span>
                </button>
              ))}
            </div>
          </Col>
        </Row>

        {/* Products Grid */}
        <Row>
          <Col>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold">
                {categories.find(c => c.id === activeCategory)?.name}
              </h3>
              <span className="text-muted">{filteredProducts.length} products</span>
            </div>
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {filteredProducts.map(product => (
                <Col key={product.id}>
                  <ProductCard 
                    product={product} 
                    onAddToCart={addToCart}
                    inCart={cartItems.find(item => item.id === product.id)?.quantity || 0}
                  />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>

      {/* Features Section */}
      <div className="bg-light py-5 mt-5">
        <Container>
          <Row className="text-center g-4">
            <Col md={3}>
              <div className="feature-box">
                <div className="feature-icon">🚚</div>
                <h5>Free Delivery</h5>
                <p className="text-muted">On orders over $35</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-box">
                <div className="feature-icon">⭐</div>
                <h5>Best Quality</h5>
                <p className="text-muted">Fresh from local farms</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-box">
                <div className="feature-icon">💰</div>
                <h5>Best Prices</h5>
                <p className="text-muted">Daily deals & discounts</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="feature-box">
                <div className="feature-icon">🔄</div>
                <h5>Easy Returns</h5>
                <p className="text-muted">30-day return policy</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-light py-4 mt-auto">
        <Container className="text-center">
          <p className="mb-0"> FreshMart Supermarket. All rights reserved.</p>
          <small className="text-muted">Fresh groceries delivered to your door</small>
        </Container>
      </footer>

      {/* Cart Modal */}
      <CartModal 
        show={showCart} 
        onHide={() => setShowCart(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        total={cartTotal}
      />
    </div>
  );
}

export default App;
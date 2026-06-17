import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import Navbar from './Navbar';

const categories = [
  {
    name: '🌵 Succulents & Cacti',
    plants: [
      { id: 1, name: 'Echeveria', price: 8.99, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200&h=200&fit=crop' },
      { id: 2, name: 'Golden Barrel Cactus', price: 12.99, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=200&h=200&fit=crop' },
      { id: 3, name: 'Aloe Vera', price: 10.99, image: 'https://images.unsplash.com/photo-1620803366004-119b57f54cd6?w=200&h=200&fit=crop' },
      { id: 4, name: 'Jade Plant', price: 9.99, image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=200&h=200&fit=crop' },
      { id: 5, name: 'Haworthia', price: 7.99, image: 'https://images.unsplash.com/photo-1604336989012-2eca37b9a9eb?w=200&h=200&fit=crop' },
      { id: 6, name: 'String of Pearls', price: 14.99, image: 'https://images.unsplash.com/photo-1618402776703-5f25e55ff79d?w=200&h=200&fit=crop' },
    ],
  },
  {
    name: '🌿 Tropical Foliage',
    plants: [
      { id: 7, name: 'Monstera Deliciosa', price: 24.99, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=200&h=200&fit=crop' },
      { id: 8, name: 'Bird of Paradise', price: 34.99, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=200&h=200&fit=crop' },
      { id: 9, name: 'Fiddle Leaf Fig', price: 29.99, image: 'https://images.unsplash.com/photo-1599598425947-5202edd56fda?w=200&h=200&fit=crop' },
      { id: 10, name: 'Philodendron', price: 16.99, image: 'https://images.unsplash.com/photo-1601985705806-5b9a291f470f?w=200&h=200&fit=crop' },
      { id: 11, name: 'Pothos', price: 11.99, image: 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=200&h=200&fit=crop' },
      { id: 12, name: 'Peace Lily', price: 18.99, image: 'https://images.unsplash.com/photo-1593691512429-cf9ad9e6b5f9?w=200&h=200&fit=crop' },
    ],
  },
  {
    name: '🌸 Flowering Plants',
    plants: [
      { id: 13, name: 'Orchid', price: 21.99, image: 'https://images.unsplash.com/photo-1566873535350-b6b0fe18e2d7?w=200&h=200&fit=crop' },
      { id: 14, name: 'African Violet', price: 9.99, image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=200&h=200&fit=crop' },
      { id: 15, name: 'Anthurium', price: 19.99, image: 'https://images.unsplash.com/photo-1611735342003-89f3f47294f6?w=200&h=200&fit=crop' },
      { id: 16, name: 'Bromeliad', price: 17.99, image: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=200&h=200&fit=crop' },
      { id: 17, name: 'Kalanchoe', price: 8.99, image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=200&h=200&fit=crop' },
      { id: 18, name: 'Christmas Cactus', price: 13.99, image: 'https://images.unsplash.com/photo-1608450555064-f07e26f15e9c?w=200&h=200&fit=crop' },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const isInCart = (id) => cartItems.some(i => i.id === id);

  return (
    <>
      <Navbar />
      <main className="product-page">
        <h1 className="page-title">Our Plants</h1>
        {categories.map(cat => (
          <section key={cat.name} className="category-section">
            <h2 className="category-title">{cat.name}</h2>
            <div className="plant-grid">
              {cat.plants.map(plant => (
                <div key={plant.id} className="plant-card">
                  <img src={plant.image} alt={plant.name} className="plant-img" />
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p className="plant-price">${plant.price.toFixed(2)}</p>
                    <button
                      className={`add-btn ${isInCart(plant.id) ? 'added' : ''}`}
                      onClick={() => dispatch(addItem(plant))}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id) ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export default ProductList;

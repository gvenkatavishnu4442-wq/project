import ProductCard from '../components/ProductCard'
import './product.css';

function Products() {
  const products = [
    {
      id: 1,
      name: "Rice",
      category: "Grocery",
      price: 60,
      image: "https://via.placeholder.com/150"
    },
    {
      id: 2,
      name: "Shirt",
      category: "Clothes",
      price: 800,
      image: "https://via.placeholder.com/150"
    },
    {
      id: 3,
      name: "Mobile",
      category: "Electronics",
      price: 15000,
      image: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div className="products-container">
      <h2>Products</h2>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard 
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
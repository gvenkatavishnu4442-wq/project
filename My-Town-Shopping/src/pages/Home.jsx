import './home.css'

function Home() {
  return (
    <div className="home">
      <h1>Welcome to My Town Shopping</h1>

      <p>Shop from your local town stores</p>
       <button className="shop-btn">🛒 Shop Now</button>

      <h2>Categories</h2>

      <div className="category-buttons">
        <button>Grocery</button>
        <button>Clothes</button>
        <button>Electronics</button>
        <button>Vegetables</button>
      </div>
    </div>
  );
}

export default Home;
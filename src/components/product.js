//Products Component
function Products()
{
  return(
    <div className="products">
      <h2>Products</h2>
      <div className="product-list">
        <div className="product">
          <img src="https://via.placeholder.com/150" alt="Product 1" />
          <h3>Product 1</h3>
          <p>$10.00</p>
        </div>
        <div className="product">
          <img src="https://via.placeholder.com/150" alt="Product 2" />
          <h3>Product 2</h3>
          <p>$15.00</p>
        </div>
        <div className="product">
          <img src="https://via.placeholder.com/150" alt="Product 3" />
          <h3>Product 3</h3>
          <p>$20.00</p>
        </div>
      </div>        
    </div>
  )
}

export default Products;
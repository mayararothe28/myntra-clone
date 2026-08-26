import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import Footer from "../Components/Footer";

import Navbar from "../Components/Navbar";
import Loader from "../Components/Loader";

import { addToCart, addToWishlist } from "../REDUX/CartSlice";

import { getProductById } from "../Services/Api";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState("");

  const [selectedImage, setSelectedImage] = useState("");

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);

        const data = await getProductById(id);

        setProduct(data);

        setSelectedImage(data.thumbnail);
      } catch (error) {
        console.log(error);

        setError("Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />

        <Loader />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />

        <div className="product-error">{error}</div>
      </>
    );
  }

  if (!product) {
    return null;
  }

  const price = Math.round(product.price * 83);

  const handleAddToBag = () => {
    if (!selectedSize) {
      alert("Please select a size");

      return;
    }

    const cartProduct = {
      ...product,

      selectedSize: selectedSize,

      quantity: quantity,
    };

    console.log("PRODUCT GOING TO CART =", cartProduct);

    dispatch(addToCart(cartProduct));

    alert(`Added To Bag - Size ${selectedSize} - Quantity ${quantity}`);
  };

  const handleWishlist = () => {
    dispatch(addToWishlist(product));

    alert("Added To Wishlist");
  };

  return (
    <>
      <Navbar />

      <main className="product-details-page">
        <div className="product-images">
          <div className="thumbnail-list">
            {product.images?.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={product.title}
                className="thumbnail-image"
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>

          <div className="main-product-image">
            <img src={selectedImage || product.thumbnail} alt={product.title} />
          </div>
        </div>

        <div className="product-details">
          <h1>{product.title}</h1>

          <p className="brand">{product.brand || "Fashion Brand"}</p>

          <div className="rating">
            ⭐ {product.rating || "4.2"}
            <span> | 100 Ratings</span>
          </div>

          <hr />

          <div className="price">
            <strong>₹{price}</strong>

            <span>MRP incl. of all taxes</span>
          </div>

          <p className="discount">
            {Math.round(product.discountPercentage)}% OFF
          </p>

          <div className="size-section">
            <h3>Select Size</h3>

            <div className="sizes">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  type="button"
                  key={size}
                  className={selectedSize === size ? "selected-size" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-box">
              <button
                type="button"
                onClick={() => {
                  if (quantity > 1) {
                    setQuantity(quantity - 1);
                  }
                }}
              >
                −
              </button>

              <span>{quantity}</span>

              <button type="button" onClick={() => setQuantity(quantity + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="details-buttons">
            <button type="button" className="add-bag" onClick={handleAddToBag}>
              🛍️ ADD TO BAG
            </button>

            <button
              type="button"
              className="wishlist-button"
              onClick={handleWishlist}
            >
              ❤️ WISHLIST
            </button>
          </div>

          <div className="description">
            <h3>Product Details</h3>

            <p>{product.description}</p>
          </div>

          <div className="delivery-info">
            <h3>Delivery Options</h3>

            <input type="text" placeholder="Enter pincode" />

            <p>Enter your pincode to check delivery.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ProductDetails;

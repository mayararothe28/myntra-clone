import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import Navbar from "../Components/Navbar";
import Loader from "../Components/Loader";

import {
  addToCart,
  addToWishlist,
} from "../Redux/CartSlice";

import { getProductById } from "../Services/Api";

import "./ProductDetails.css";


function ProductDetails() {

  const { id } = useParams();

  const dispatch = useDispatch();


  // ================= STATES =================

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState("");

  const [selectedImage, setSelectedImage] = useState("");

  const [quantity, setQuantity] = useState(1);


  // ================= GET PRODUCT =================

  useEffect(() => {

    const loadProduct = async () => {

      try {

        setLoading(true);

        const data = await getProductById(id);

        setProduct(data);

        // First image as main image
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


  // ================= LOADING =================

  if (loading) {

    return (
      <>
        <Navbar />

        <Loader />
      </>
    );

  }


  // ================= ERROR =================

  if (error) {

    return (
      <>
        <Navbar />

        <div className="product-error">

          {error}

        </div>
      </>
    );

  }


  if (!product) {

    return null;

  }


  // ================= PRICE =================

  const price = Math.round(product.price * 83);


  // ================= ADD TO CART =================

  const handleAddToBag = () => {

    // Size check

    if (!selectedSize) {

      alert("Please select a size");

      return;

    }


    // Product for cart

    const cartProduct = {

      ...product,

      selectedSize: selectedSize,

      quantity: quantity,

    };


    console.log("PRODUCT GOING TO CART =", cartProduct);


    dispatch(addToCart(cartProduct));


    alert(
      `Added To Bag - Size ${selectedSize} - Quantity ${quantity}`
    );

  };


  // ================= WISHLIST =================

  const handleWishlist = () => {

    dispatch(addToWishlist(product));

    alert("Added To Wishlist");

  };


  // ================= JSX =================

  return (
    <>

      <Navbar />


      <main className="product-details-page">


        {/* ================= PRODUCT IMAGES ================= */}

        <div className="product-images">


          {/* THUMBNAILS */}

          <div className="thumbnail-list">

            {product.images?.map((image, index) => (

              <img
                key={index}
                src={image}
                alt={product.title}
                className="thumbnail-image"

                onClick={() =>
                  setSelectedImage(image)
                }
              />

            ))}

          </div>


          {/* MAIN IMAGE */}

          <div className="main-product-image">

            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
            />

          </div>


        </div>


        {/* ================= PRODUCT DETAILS ================= */}

        <div className="product-details">


          {/* PRODUCT NAME */}

          <h1>

            {product.title}

          </h1>


          {/* BRAND */}

          <p className="brand">

            {product.brand || "Fashion Brand"}

          </p>


          {/* RATING */}

          <div className="rating">

            ⭐ {product.rating || "4.2"}

            <span>

              {" "} | 100 Ratings

            </span>

          </div>


          <hr />


          {/* PRICE */}

          <div className="price">

            <strong>

              ₹{price}

            </strong>

            <span>

              MRP incl. of all taxes

            </span>

          </div>


          {/* DISCOUNT */}

          <p className="discount">

            {Math.round(product.discountPercentage)}% OFF

          </p>


          {/* ================= SIZE ================= */}

          <div className="size-section">

            <h3>

              Select Size

            </h3>


            <div className="sizes">

              {["S", "M", "L", "XL", "XXL"].map(
                (size) => (

                  <button
                    type="button"
                    key={size}

                    className={
                      selectedSize === size
                        ? "selected-size"
                        : ""
                    }

                    onClick={() =>
                      setSelectedSize(size)
                    }
                  >

                    {size}

                  </button>

                )
              )}

            </div>

          </div>


          {/* ================= QUANTITY ================= */}

          <div className="quantity-section">

            <h3>

              Quantity

            </h3>


            <div className="quantity-box">


              {/* MINUS */}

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


              {/* NUMBER */}

              <span>

                {quantity}

              </span>


              {/* PLUS */}

              <button
                type="button"

                onClick={() =>
                  setQuantity(quantity + 1)
                }
              >

                +

              </button>


            </div>

          </div>


          {/* ================= BUTTONS ================= */}

          <div className="details-buttons">


            {/* ADD TO BAG */}

            <button
              type="button"

              className="add-bag"

              onClick={handleAddToBag}
            >

              🛍️ ADD TO BAG

            </button>


            {/* WISHLIST */}

            <button
              type="button"

              className="wishlist-button"

              onClick={handleWishlist}
            >

              ❤️ WISHLIST

            </button>


          </div>


          {/* ================= DESCRIPTION ================= */}

          <div className="description">

            <h3>

              Product Details

            </h3>

            <p>

              {product.description}

            </p>

          </div>


          {/* ================= DELIVERY ================= */}

          <div className="delivery-info">

            <h3>

              Delivery Options

            </h3>


            <input
              type="text"
              placeholder="Enter pincode"
            />


            <p>

              Enter your pincode to check delivery.

            </p>

          </div>


        </div>

      </main>

    </>
  );
}


export default ProductDetails;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../Services/Api";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Loader from "../Components/Loader";
import { useDispatch } from "react-redux";

import {
  addToCart,
  addToWishlist
} from "../Redux/CartSlice";

import "./Home.css";

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();


  // GET PRODUCTS

  useEffect(() => {

    const loadProducts = async () => {

      try {

        const data = await getProducts();

        console.log("HOME PRODUCTS COUNT =", data.length);

        setProducts(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    loadProducts();

  }, []);


  return (
    <>
      <Navbar />


      <main className="home-page">


        {/* ================= HERO ================= */}

        <section className="hero">

          <div className="hero-content">

            <p className="hero-small">
              NEW SEASON
            </p>

            <h1>
              BIG FASHION
              <br />
              BIG SAVINGS
            </h1>

            <p>
              Discover the latest styles for Men, Women & Kids.
            </p>

            <Link to="/products">

              <button>
                SHOP NOW
              </button>

            </Link>

          </div>

        </section>


        {/* ================= SHOP BY CATEGORY ================= */}

        <section className="home-section">

          <h2>
            SHOP BY CATEGORY
          </h2>


          <div className="category-cards">


            {/* MEN */}

            <Link
              to="/products?category=men"
              className="category-card"
            >

              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80"
                alt="Men Fashion"
              />

              <div>

                <h3>
                  MEN
                </h3>

                <p>
                  Latest Fashion
                </p>

              </div>

            </Link>


            {/* WOMEN */}

            <Link
              to="/products?category=women"
              className="category-card"
            >

              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
                alt="Women Fashion"
              />

              <div>

                <h3>
                  WOMEN
                </h3>

                <p>
                  Trending Styles
                </p>

              </div>

            </Link>


            {/* KIDS */}

            <Link
              to="/products?category=kids"
              className="category-card"
            >

              <img
                src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80"
                alt="Kids Fashion"
              />

              <div>

                <h3>
                  KIDS
                </h3>

                <p>
                  Cool & Comfortable
                </p>

              </div>

            </Link>


            {/* BEAUTY */}

            <Link
              to="/products?category=beauty"
              className="category-card"
            >

              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
                alt="Beauty"
              />

              <div>

                <h3>
                  BEAUTY
                </h3>

                <p>
                  Beauty Essentials
                </p>

              </div>

            </Link>

          </div>

        </section>


        {/* ================= TRENDING PRODUCTS ================= */}

        <section className="trending-section">

          <h2>
            TRENDING PRODUCTS
          </h2>
          <p style={{textAlign: "center"}}>
  Total Products: {products.length}
</p>


          {loading ? (

            <Loader />

          ) : (

            <div className="trending-products">

              {products.map((product) => (

                <Link
                  to={`/product/${product.id}`}
                  className="home-product-card"
                  key={product.id}
                >

                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />


                  <div className="home-product-info">

  <h3>
    {product.title}
  </h3>

  <p>
    {product.brand || "Fashion Brand"}
  </p>

  <strong>
    ₹{Math.round(product.price * 83)}
  </strong>


  <div className="home-product-buttons">

    <button
      type="button"
      onClick={(e) => {

        e.preventDefault();

        dispatch(
          addToCart({
            ...product,
            selectedSize: "M"
          })
        );

        alert("Added To Bag");

      }}
    >
      🛍️ ADD TO BAG
    </button>


    <button
      type="button"
      onClick={(e) => {

        e.preventDefault();

        dispatch(
          addToWishlist(product)
        );

        alert("Added To Wishlist");

      }}
    >
      ❤️
    </button>

  </div>

</div>

                </Link>

              ))}

            </div>

          )}

        </section>


        {/* ================= OFFER ================= */}

        <section className="offer-section">

          <p>
            FLAT 50% OFF
          </p>

          <h2>
            STYLE THAT SPEAKS
          </h2>

          <Link to="/products">

            <button>
              EXPLORE NOW
            </button>

          </Link>

        </section>


      </main>


      <Footer />

    </>
  );
}

export default Home;
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import Navbar from "../Components/Navbar";
import Loader from "../Components/Loader";

import {
  addToCart,
  addToWishlist
} from "../Redux/CartSlice";

import { getProducts } from "../Services/Api";

import "./Products.css";


function Products() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sort, setSort] = useState("");

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  const dispatch = useDispatch();


  // GET PRODUCTS

  useEffect(() => {

    const loadProducts = async () => {

      try {

        setLoading(true);

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    loadProducts();

  }, []);


  // FILTER

  let filteredProducts = products.filter((product) => {

    const searchMatch =
      product.title
        .toLowerCase()
        .includes(search.toLowerCase());


    if (!category) {
      return searchMatch;
    }


    const categoryMatch =
      product.category
        ?.toLowerCase()
        .includes(category.toLowerCase());


    return searchMatch && categoryMatch;

  });


  // SORT

  if (sort === "low") {

    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );

  }


  if (sort === "high") {

    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );

  }


  // LOADING

  if (loading) {

    return (
      <>
        <Navbar />
        <Loader />
      </>
    );

  }


  return (
    <>
      <Navbar />


      <main className="products-page">


        {/* HEADER */}

        <div className="products-top">


          <div className="products-heading">

            <h1>

              {search
                ? `Search Results for "${search}"`
                : category
                ? `${category.toUpperCase()} PRODUCTS`
                : "ALL PRODUCTS"}

            </h1>

            <p>
              {filteredProducts.length} Products
            </p>

          </div>


          {/* SORT */}

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >

            <option value="">
              Sort By
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>

          </select>


        </div>


        {/* NO PRODUCTS */}

        {filteredProducts.length === 0 ? (

          <div className="no-products">

            <h2>
              No Products Found
            </h2>

            <p>
              Try another search or category.
            </p>

            <Link to="/products">
              View All Products
            </Link>

          </div>

        ) : (


          /* PRODUCTS */

          <div className="products-grid">

            {filteredProducts.map((product) => (

              <div
                className="product-card"
                key={product.id}
              >


                {/* IMAGE */}

                <Link
                  to={`/product/${product.id}`}
                  className="product-image-link"
                >

                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />

                </Link>


                {/* INFO */}

                <div className="product-info">

                  <h3>
                    {product.title}
                  </h3>

                  <p>
                    {product.brand || "Fashion Brand"}
                  </p>

                  <strong>
                    ₹{Math.round(product.price * 83)}
                  </strong>


                  {/* BUTTONS */}

                  <div className="product-buttons">


                    <button
                      type="button"
                      onClick={() => {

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
                      onClick={() => {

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

              </div>

            ))}

          </div>

        )}

      </main>

    </>
  );
}


export default Products;
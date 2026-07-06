import React, { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "./apiConfig";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [ratings, setRatings] = useState({});
  const [darkMode, setDarkMode] = useState(true);

  const [editId, setEditId] = useState(null); // ✏️ EDIT STATE

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      const data = res.data.products || res.data;
      setProducts(data);
    } catch {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // ➕ ADD + ✏️ UPDATE
  const addProduct = async () => {
    if (!title || !price || !description || !image) {
      setError("Fill all fields");
      return;
    }

    const productData = {
      title,
      price: Number(price),
      description,
      image,
    };

    try {
      if (editId) {
        // ✏️ UPDATE
        await axios.put(`${API_URL}/${editId}`, productData);

        setProducts(
          products.map((p) =>
            p.id === editId ? { ...productData, id: editId } : p
          )
        );

        setEditId(null);
      } else {
        // ➕ ADD
        const res = await axios.post(API_URL, productData);

        setProducts([
          { ...productData, id: res.data?.id || Date.now() },
          ...products,
        ]);
      }

      // clear form
      setTitle("");
      setPrice("");
      setDescription("");
      setImage("");
      setError("");
    } catch {
      setError("Operation failed");
    }
  };

  // ❌ DELETE
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch {
      setError("Delete failed");
    }
  };

  // ✏️ EDIT FUNCTION
  const editProduct = (product) => {
    setTitle(product.title);
    setPrice(product.price);
    setDescription(product.description);
    setImage(product.image);
    setEditId(product.id);
  };

  // ⭐ RATING
  const handleRating = (id, value) => {
    setRatings({ ...ratings, [id]: value });
  };

  // 🎤 VOICE SEARCH
  const startVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.onresult = (e) => {
      setSearch(e.results[0][0].transcript);
    };
    recognition.start();
  };

  return (
    <div className={darkMode ? "dark" : "light"}>
      <div className="container">

        {/* HEADER */}
        <div className="header-section">
          <h1>🛒 Product Dashboard</h1>

          <div className="top-controls">
            <input
              type="text"
              placeholder="🔍 Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={startVoiceSearch}>🎤</button>

            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "🌙" : "☀️"}
            </button>
          </div>
        </div>

        {/* FORM */}
        <div className="form">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <button onClick={addProduct}>
            {editId ? "Update Product" : "Add Product"}
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
        {loading && <p className="status-message">Loading...</p>}

        {/* PRODUCTS */}
        <div className="card-container">
          {products
            .filter((item) =>
              item.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((item) => (
              <div className="card" key={item.id}>
                <img src={item.image} alt={item.title} />

                <h3>{item.title}</h3>
                <p>₹ {item.price}</p>
                <p>{item.description}</p>

                {/* ⭐ RATING */}
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => handleRating(item.id, star)}
                      style={{
                        cursor: "pointer",
                        color:
                          ratings[item.id] >= star ? "gold" : "gray",
                      }}
                    >
                      ⭐
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div style={{ marginTop: "10px" }}>
                  <button onClick={() => editProduct(item)}>
                    Edit
                  </button>

                  <button onClick={() => deleteProduct(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { fetchProductById, addProduct, updateProduct, fetchCategories } from "../services/productService";
import { showToast, validateForm } from "../utils/helpers";
import Loading from "../components/Loading";
import "../styles/AdminProductForm.css";

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const { categories } = useSelector((state) => state.products);
  const [categoriesLoaded, setCategoriesLoaded] = useState(categories)
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: "",
  });

  useEffect(() => {
    if (isEditMode) {
      loadProduct();
      loadCat()
    }
    // Update default category when categories are loaded
    if (categories.length > 0 && !formData.categoryId) {
      setFormData((prev) => ({
        ...prev,
        categoryId: categories[0],
      }));
    }
  }, [id, categories]);

  useEffect(() => {
    loadCat()
  }, [])

  const loadCat = async() => {
    const cats = await fetchCategories()

    setCategoriesLoaded(cats)

  }
  const loadProduct = async () => {
    try {
      const product = await fetchProductById(id);
      const categoryId =
        typeof product.category === "object" ? product.category.id : "";
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        categoryId: categoryId,
        images: product.images ? product.images[0] : ["sdf"],
      });
    } catch (error) {
      showToast("Failed to load product", "error");
      navigate("/admin");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const requiredFields = ["title", "price", "description", "categoryId"];
    //const formErrors = validateForm(formData, requiredFields);

    // if (Object.keys(formErrors).length > 0) {
    //   setErrors(formErrors);
    //   showToast("Please fill all required fields", "error");
    //   return;
    // }

    if (isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      setErrors({ price: "Price must be a valid number greater than 0" });
      showToast("Invalid price", "error");
      return;
    }

    setSubmitting(true);
    console.log(formData)

    try {
      const productData = {
        title: formData.title,
        price: parseFloat(formData.price),
        description: formData.description,
        categoryId: parseInt(formData.categoryId),
        images: formData.images ? [formData.images] : ["test"],
      };

      if (isEditMode) {
        await updateProduct(id, productData);
        showToast("Product updated successfully", "success");
      } else {
        await addProduct(productData);
        showToast("Product added successfully", "success");
      }

      navigate("/admin");
    } catch (error) {
      showToast(error.message || "Failed to save product", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-product-form-page">
      <div className="form-container">
        <h1>{isEditMode ? "Edit Product" : "Add New Product"}</h1>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="title">Product Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter product title"
            />
            {errors.title && <span className="error">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
              {errors.price && <span className="error">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="categoryId">Category *</label>
              <select
                id="categoryId"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
              >
                <option value="">Select a category</option>
                {categoriesLoaded.length > 0 ? (
                  categoriesLoaded.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>
                    Loading categories...
                  </option>
                )}
              </select>
              {errors.categoryId && (
                <span className="error">{errors.categoryId}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              rows="5"
            />
            {errors.description && (
              <span className="error">{errors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="images">Image URL</label>
            <input
              type="url"
              id="images"
              name="images"
              value={formData.images}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
            />
            <small>Image URL from Escuelajs API or external source</small>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="btn-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={submitting}
            >
              {submitting ? "Saving..." : isEditMode ? "Update Product" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

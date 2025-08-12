import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CFormTextarea,
  CRow,
} from '@coreui/react';
import { DocsComponents, DocsExample } from 'src/components';

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    productName: '',
    brand: '',
    category: '',
    description: '',
    image: null,
    price: '',
    stock: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log('Fetching categories from /api/category...');
        const res = await axios.get('http://localhost:5000/api/category');
        console.log('Categories response:', res.data);
        const fetchedCategories = res.data.category || res.data || [];
        setCategories(fetchedCategories);
        console.log('Categories state after setting:', fetchedCategories);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        console.error('Error details:', err.response ? err.response.data : err.message);
        setCategories([]);
      }
    };

    const fetchBrands = async () => {
      try {
        console.log('Fetching brands from /api/brand...');
        const res = await axios.get('http://localhost:5000/api/brand');
        console.log('Brands response:', res.data);
        setBrands(res.data.brands || []);
        console.log('Brands state after setting:', res.data.brands || []);
      } catch (err) {
        console.error('Failed to fetch brands:', err);
        console.error('Error details:', err.response ? err.response.data : err.message);
        setBrands([]);
      }
    };

    Promise.all([fetchCategories(), fetchBrands()]).finally(() => {
      console.log('Finished fetching categories and brands');
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    console.log('Categories state updated:', categories);
  }, [categories]);

  useEffect(() => {
    console.log('Brands state updated:', brands);
  }, [brands]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSelectChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    const { productName, brand, category, price, stock } = formData;
    if (!productName || !brand || !category || !price || !stock) {
      setError('Please fill in all required fields (Product Name, Brand, Category, Price, Stock).');
      return;
    }

    if (parseFloat(price) <= 0 || parseInt(stock) < 0) {
      setError('Price must be greater than 0, and Stock cannot be negative.');
      return;
    }

    try {
      const productData = new FormData();
      productData.append("name", productName);
      productData.append("brand_id", brand);
      productData.append("category", category);
      productData.append("description", formData.description);
      if (formData.image) {
        productData.append("image", formData.image);
      }
      productData.append("price", parseFloat(price));
      productData.append("stock", parseInt(stock));

      console.log('Submitting product data:', productData);
      const res = await axios.post('http://localhost:5000/api/products', productData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log('Product creation response:', res.data);
      setSuccess('Product added successfully!');
      setFormData({
        productName: '',
        brand: '',
        category: '',
        description: '',
        image: null,
        price: '',
        stock: '',
      });
    } catch (err) {
      console.error('Failed to add product:', err);
      console.error('Error details:', err.response ? err.response.data : err.message);
      setError(err.response?.data?.error || 'Failed to add product. Please try again.');
    }
  };

  if (loading) {
    console.log('Rendering loading state...');
    return <div>Loading...</div>;
  }

  console.log('Categories state before rendering dropdown:', categories);
  console.log('Brands state before rendering dropdown:', brands);

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add New Product</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                <div className="mb-3">
                  <CFormLabel htmlFor="productName">Product Name</CFormLabel>
                  <CFormInput
                    type="text"
                    id="productName"
                    placeholder="e.g., Spherical Roller Bearing"
                    value={formData.productName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="brand">Brands</CFormLabel>
                  <CFormSelect
                    id="brand"
                    value={formData.brand}
                    onChange={handleSelectChange}
                  >
                    <option value="">Select a Brand</option>
                    {brands.map((brand) => (
                      <option key={brand._id} value={brand._id}>
                        {brand.name}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="category">Category</CFormLabel>
                  <CFormSelect
                    id="category"
                    value={formData.category}
                    onChange={handleSelectChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => {
                      console.log('Rendering category option:', category);
                      return (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      );
                    })}
                  </CFormSelect>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="description">Description</CFormLabel>
                  <CFormTextarea
                    id="description"
                    rows={3}
                    placeholder="e.g., High-quality roller bearing"
                    value={formData.description}
                    onChange={handleInputChange}
                  ></CFormTextarea>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="image">Image</CFormLabel>
                  <CFormInput
                    type="file"
                    id="image"
                    accept="image/jpeg,image/jpg,image/png"
                    onChange={handleFileChange}
                  />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="price">Price</CFormLabel>
                  <CFormInput
                    type="number"
                    id="price"
                    placeholder="e.g., 150"
                    value={formData.price}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="stock">Stock</CFormLabel>
                  <CFormInput
                    type="number"
                    id="stock"
                    placeholder="e.g., 50"
                    value={formData.stock}
                    onChange={handleInputChange}
                  />
                </div>
                <CButton color="primary" onClick={handleSubmit}>
                  Add Product
                </CButton>
              </CForm>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AddProduct;
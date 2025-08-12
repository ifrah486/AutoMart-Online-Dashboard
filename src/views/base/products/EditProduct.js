import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  CFormCheck,
  CRow,
} from '@coreui/react';
import { DocsExample } from 'src/components';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    brand_id: '',
    category: '',
    description: '',
    price: '',
    stock: '',
    isOnSale: false,
    salePrice: '',
    saleStartDate: '',
    saleEndDate: '',
    image: '',
  });
  const [imageFile, setImageFile] = useState(null); // for new upload
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await axios.get(`http://localhost:5000/api/products/${id}`);
        const product = productRes.data.product || {};

        if (!product._id) throw new Error('Product not found');

        const newFormData = {
          name: product.name || '',
          brand_id: product.brand_id?._id || '',
          category: product.category?._id || '',
          description: product.description || '',
          price: product.price !== undefined ? product.price.toString() : '',
          stock: product.stock !== undefined ? product.stock.toString() : '',
          isOnSale: product.isOnSale || false,
          salePrice: product.salePrice !== undefined ? product.salePrice.toString() : '',
          saleStartDate: product.saleStartDate ? new Date(product.saleStartDate).toISOString().split('T')[0] : '',
          saleEndDate: product.saleEndDate ? new Date(product.saleEndDate).toISOString().split('T')[0] : '',
          image: product.image || '',
        };

        setFormData(newFormData);

        const brandsRes = await axios.get('http://localhost:5000/api/brand');
        const categoriesRes = await axios.get('http://localhost:5000/api/category');
        setBrands(brandsRes.data.brands || []);
        setCategories(categoriesRes.data.category || []);

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch product. Please try again.');
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleInputChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    const {
      name, brand_id, category, description, price, stock,
      isOnSale, salePrice, saleStartDate, saleEndDate
    } = formData;

    if (!name || !brand_id || !category || !price || !stock) {
      setError('Name, brand, category, price, and stock are required.');
      return;
    }

    if (isOnSale && (!salePrice || !saleStartDate || !saleEndDate)) {
      setError('Sale details are required when the product is on sale.');
      return;
    }

    try {
      const updatedProduct = new FormData();
      updatedProduct.append('name', name);
      updatedProduct.append('brand_id', brand_id);
      updatedProduct.append('category', category);
      updatedProduct.append('description', description);
      updatedProduct.append('price', price);
      updatedProduct.append('stock', stock);
      updatedProduct.append('isOnSale', isOnSale);
      if (isOnSale) {
        updatedProduct.append('salePrice', salePrice);
        updatedProduct.append('saleStartDate', saleStartDate);
        updatedProduct.append('saleEndDate', saleEndDate);
      }

      if (imageFile) {
        updatedProduct.append('image', imageFile); // only send if changed
      }

      await axios.put(`http://localhost:5000/api/products/${id}`, updatedProduct, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Product updated successfully!');
      setTimeout(() => navigate('/base/products'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update product. Please try again.');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader><strong>Edit Product</strong></CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                {/* Basic Fields */}
                <div className="mb-3">
                  <CFormLabel htmlFor="name">Product Name</CFormLabel>
                  <CFormInput type="text" id="name" value={formData.name} onChange={handleInputChange} />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="brand_id">Brand</CFormLabel>
                  <CFormSelect id="brand_id" value={formData.brand_id} onChange={handleInputChange}>
                    <option value="">Select a brand</option>
                    {brands.map((brand) => (
                      <option key={brand._id} value={brand._id}>{brand.name}</option>
                    ))}
                  </CFormSelect>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="category">Category</CFormLabel>
                  <CFormSelect id="category" value={formData.category} onChange={handleInputChange}>
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </CFormSelect>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="description">Description</CFormLabel>
                  <CFormInput type="text" id="description" value={formData.description} onChange={handleInputChange} />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="price">Price</CFormLabel>
                  <CFormInput type="number" id="price" value={formData.price} onChange={handleInputChange} />
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="stock">Stock</CFormLabel>
                  <CFormInput type="number" id="stock" value={formData.stock} onChange={handleInputChange} />
                </div>

                {/* Image Section */}
                <div className="mb-3">
                  <CFormLabel>Current Image</CFormLabel><br />
                  {formData.image ? (
                    <img
                      src={`http://localhost:5000${formData.image}`}
                      alt="Product"
                      style={{ maxWidth: '200px', maxHeight: '200px' }}
                    />
                  ) : (
                    <div>No image available</div>
                  )}
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="image">Change Image</CFormLabel>
                  <CFormInput type="file" id="image" onChange={handleImageChange} accept="image/*" />
                </div>

                {/* Sale Fields */}
                <div className="mb-3">
                  <CFormCheck
                    id="isOnSale"
                    label="On Sale"
                    checked={formData.isOnSale}
                    onChange={handleInputChange}
                  />
                </div>
                {formData.isOnSale && (
                  <>
                    <div className="mb-3">
                      <CFormLabel htmlFor="salePrice">Sale Price</CFormLabel>
                      <CFormInput type="number" id="salePrice" value={formData.salePrice} onChange={handleInputChange} />
                    </div>
                    <div className="mb-3">
                      <CFormLabel htmlFor="saleStartDate">Sale Start Date</CFormLabel>
                      <CFormInput type="date" id="saleStartDate" value={formData.saleStartDate} onChange={handleInputChange} />
                    </div>
                    <div className="mb-3">
                      <CFormLabel htmlFor="saleEndDate">Sale End Date</CFormLabel>
                      <CFormInput type="date" id="saleEndDate" value={formData.saleEndDate} onChange={handleInputChange} />
                    </div>
                  </>
                )}

                {/* Submit Buttons */}
                <CButton color="primary" onClick={handleSubmit}>Update Product</CButton>
                <CButton color="secondary" onClick={() => navigate('/base/products')} className="ms-2">Cancel</CButton>
              </CForm>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default EditProduct;

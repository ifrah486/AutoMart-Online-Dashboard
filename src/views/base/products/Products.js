import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableCaption,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react';
import { DocsExample } from 'src/components';

const ProductsTable = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        console.log('Products response:', res.data);
        setProducts(res.data.products || []);
      } catch (err) {
        console.error('Failed to fetch products', err);
        setError('Failed to fetch products. Please try again.');
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${productId}`);
        setProducts(products.filter((product) => product._id !== productId));
        alert('Product deleted successfully!');
      } catch (err) {
        console.error('Failed to delete product:', err);
        setError(err.response?.data?.error || 'Failed to delete product. Please try again.');
      }
    }
  };

  const handleToggleSale = async (product) => {
    try {
      const updatedProduct = { ...product, isOnSale: !product.isOnSale };
      if (!updatedProduct.isOnSale) {
        updatedProduct.salePrice = undefined;
        updatedProduct.saleStartDate = undefined;
        updatedProduct.saleEndDate = undefined;
      } else {
        // Set default sale values if enabling sale
        updatedProduct.salePrice = product.price * 0.8; // 20% discount
        updatedProduct.saleStartDate = new Date();
        updatedProduct.saleEndDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
      }

      const res = await axios.put(`http://localhost:5000/api/products/${product._id}`, updatedProduct);
      setProducts(products.map((p) => (p._id === product._id ? res.data.product : p)));
      alert(`Sale status updated: Product is now ${updatedProduct.isOnSale ? 'on sale' : 'not on sale'}`);
    } catch (err) {
      console.error('Failed to toggle sale status:', err);
      setError(err.response?.data?.error || 'Failed to toggle sale status. Please try again.');
    }
  };

  // Helper function to format dates
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Products</strong>
          </CCardHeader>
          <CCardBody>
            {error && <div className="alert alert-danger">{error}</div>}
            <DocsExample href="components/table#captions">
              <CTable caption="top">
                <CTableCaption>List of Products</CTableCaption>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell scope="col">#</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Name</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Brand</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Category</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Price</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Sale Price</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Sale Start</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Sale End</CTableHeaderCell>
                    <CTableHeaderCell scope="col">On Sale</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Stock</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Actions</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {products.map((product, index) => (
                    <CTableRow key={product._id}>
                      <CTableHeaderCell scope="row">{index + 1}</CTableHeaderCell>
                      <CTableDataCell>{product.name}</CTableDataCell>
                      <CTableDataCell>{product.brand_id?.name || 'N/A'}</CTableDataCell>
                      <CTableDataCell>{product.category?.name || 'N/A'}</CTableDataCell>
                      <CTableDataCell>${product.price}</CTableDataCell>
                      <CTableDataCell>{product.isOnSale && product.salePrice ? `$${product.salePrice}` : 'N/A'}</CTableDataCell>
                      <CTableDataCell>{formatDate(product.saleStartDate)}</CTableDataCell>
                      <CTableDataCell>{formatDate(product.saleEndDate)}</CTableDataCell>
                      <CTableDataCell>{product.isOnSale ? 'Yes' : 'No'}</CTableDataCell>
                      <CTableDataCell>{product.stock}</CTableDataCell>
                      <CTableDataCell>
                        <CButton
                          color="primary"
                          size="sm"
                          onClick={() => navigate(`/products/edit/${product._id}`)}
                          className="me-2"
                        >
                          Edit
                        </CButton>
                        <CButton
                          color={product.isOnSale ? "warning" : "success"}
                          size="sm"
                          onClick={() => handleToggleSale(product)}
                          className="me-2"
                        >
                          {product.isOnSale ? 'Remove Sale' : 'Add Sale'}
                        </CButton>
                        <CButton
                          color="danger"
                          size="sm"
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default ProductsTable;
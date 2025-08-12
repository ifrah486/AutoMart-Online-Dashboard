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

const BrandsTable = () => {
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/brand');
        console.log('Brands response:', res.data);
        setBrands(res.data.brands || []);
      } catch (err) {
        console.error('Failed to fetch brands', err);
        setError('Failed to fetch brands. Please try again.');
        setBrands([]);
      }
    };

    fetchBrands();
  }, []);

  const handleDelete = async (brandId) => {
    if (window.confirm('Are you sure you want to delete this brand?')) {
      try {
        await axios.delete(`http://localhost:5000/api/brand/${brandId}`);
        setBrands(brands.filter((brand) => brand._id !== brandId));
        alert('Brand deleted successfully!');
      } catch (err) {
        console.error('Failed to delete brand:', err);
        setError(err.response?.data?.error || 'Failed to delete brand. Please try again.');
      }
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Brands</strong>
          </CCardHeader>
          <CCardBody>
            {error && <div className="alert alert-danger">{error}</div>}
            <DocsExample href="components/table#captions">
              <CTable caption="top">
                <CTableCaption>List of Brands</CTableCaption>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell scope="col">#</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Name</CTableHeaderCell>
                    <CTableHeaderCell scope="col">Actions</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {brands.map((brand, index) => (
                    <CTableRow key={brand._id}>
                      <CTableHeaderCell scope="row">{index + 1}</CTableHeaderCell>
                      <CTableDataCell>{brand.name}</CTableDataCell>
                      <CTableDataCell>
                        <CButton
                          color="primary"
                          size="sm"
                          onClick={() => navigate(`/brands/edit/${brand._id}`)} // This path matches the route in App.jsx
                          className="me-2"
                        >
                          Edit
                        </CButton>
                        <CButton
                          color="danger"
                          size="sm"
                          onClick={() => handleDelete(brand._id)}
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

export default BrandsTable;
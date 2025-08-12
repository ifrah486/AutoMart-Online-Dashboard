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
  CRow,
} from '@coreui/react';
import { DocsExample } from 'src/components';

const EditBrand = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/brand/${id}`);
        console.log('Brand response:', res.data);
        const brand = res.data.brand || {};
        if (!brand.name) {
          throw new Error('Brand not found');
        }
        setFormData({ name: brand.name || '' });
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch brand:', err);
        setError(err.response?.data?.error || 'Failed to fetch brand. It may have been deleted or does not exist.');
        setLoading(false);
      }
    };

    fetchBrand();
  }, [id]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    const { name } = formData;
    if (!name) {
      setError('Brand name is required.');
      return;
    }

    try {
      const res = await axios.put(`http://localhost:5000/api/brand/${id}`, { name });
      console.log('Brand update response:', res.data);
      setSuccess('Brand updated successfully!');
      setTimeout(() => {
        navigate('/base/brands'); // Redirect to /base/brands after successful update
      }, 1500);
    } catch (err) {
      console.error('Failed to update brand:', err);
      setError(err.response?.data?.error || 'Failed to update brand. Please try again.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <CRow>
        <CCol xs={12}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Edit Brand</strong>
            </CCardHeader>
            <CCardBody>
              <div className="alert alert-danger">{error}</div>
              <CButton color="secondary" onClick={() => navigate('/base/brands')}>
                Back to Brands
              </CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    );
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Edit Brand</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                <div className="mb-3">
                  <CFormLabel htmlFor="name">Brand Name</CFormLabel>
                  <CFormInput
                    type="text"
                    id="name"
                    placeholder="e.g., SKF"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <CButton color="primary" onClick={handleSubmit}>
                  Update Brand
                </CButton>
                <CButton
                  color="secondary"
                  onClick={() => navigate('/base/brands')} // Update Cancel button redirect
                  className="ms-2"
                >
                  Cancel
                </CButton>
              </CForm>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default EditBrand;
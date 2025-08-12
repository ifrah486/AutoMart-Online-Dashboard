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
  CRow,
} from '@coreui/react';
import { DocsExample } from 'src/components';

const AddBrand = () => {
  const [formData, setFormData] = useState({
    brandName: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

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

    const { brandName } = formData;
    if (!brandName) {
      setError('Please fill in the required field: Brand Name.');
      return;
    }

    try {
      const brandData = { name: brandName }; // Send as JSON
      console.log('Submitting brand data:', brandData);
      const res = await axios.post('http://localhost:5000/api/brand', brandData, {
        headers: {
          "Content-Type": "application/json", // Send as JSON
        },
      });
      console.log('Brand creation response:', res.data);
      setSuccess('Brand added successfully!');
      setFormData({
        brandName: '',
      });
    } catch (err) {
      console.error('Failed to add brand:', err);
      console.error('Error details:', err.response ? err.response.data : err.message);
      setError(err.response?.data?.error || 'Failed to add brand. Please try again.');
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add New Brand</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                <div className="mb-3">
                  <CFormLabel htmlFor="brandName">Brand Name</CFormLabel>
                  <CFormInput
                    type="text"
                    id="brandName"
                    placeholder="e.g., Nike"
                    value={formData.brandName}
                    onChange={handleInputChange}
                  />
                </div>
                <CButton color="primary" onClick={handleSubmit}>
                  Add Brand
                </CButton>
              </CForm>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default AddBrand;
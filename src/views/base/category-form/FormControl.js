import React, { useState } from 'react';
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

const FormControl = () => {
  const [formData, setFormData] = useState({
    CategoryName: '',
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

    const { CategoryName } = formData;
    if (!CategoryName) {
      setError('Please fill in the required field: Category Name.');
      return;
    }

    try {
      const categoryData = { name: CategoryName };
      console.log('Submitting category data:', categoryData);
      const res = await axios.post('http://localhost:5000/api/category', categoryData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log('Category creation response:', res.data);
      setSuccess('Category added successfully!');
      setFormData({
        CategoryName: '',
      });
    } catch (err) {
      console.error('Failed to add category:', err);
      console.error('Error details:', err.response ? err.response.data : err.message);
      if (err.response) {
        console.error('Response status:', err.response.status);
        console.error('Response headers:', err.response.headers);
        console.error('Response body:', err.response.data); // Log the full response body
      }
      setError(err.response?.data?.error || 'Failed to add category. Please try again.');
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Add New Category</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                <div className="mb-3">
                  <CFormLabel htmlFor="CategoryName">Category Name</CFormLabel>
                  <CFormInput
                    type="text"
                    id="CategoryName"
                    placeholder="e.g., Electronics"
                    value={formData.CategoryName}
                    onChange={handleInputChange}
                  />
                </div>
                <CButton color="primary" onClick={handleSubmit}>
                  Add Category
                </CButton>
              </CForm>
            </DocsExample>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default FormControl;
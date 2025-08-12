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

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/category/${id}`);
        console.log('Category response:', res.data);
        const category = res.data.category || {};
        if (!category.name) {
          throw new Error('Category not found');
        }
        setFormData({ name: category.name || '' });
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch category:', err);
        setError(err.response?.data?.error || 'Failed to fetch category. It may have been deleted or does not exist.');
        setLoading(false);
      }
    };

    fetchCategory();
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
      setError('Category name is required.');
      return;
    }

    try {
      const res = await axios.put(`http://localhost:5000/api/category/${id}`, { name });
      console.log('Category update response:', res.data);
      setSuccess('Category updated successfully!');
      setTimeout(() => {
        navigate('/base/categories'); // Redirect to /base/categories after successful update
      }, 1500);
    } catch (err) {
      console.error('Failed to update category:', err);
      setError(err.response?.data?.error || 'Failed to update category. Please try again.');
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
              <strong>Edit Category</strong>
            </CCardHeader>
            <CCardBody>
              <div className="alert alert-danger">{error}</div>
              <CButton color="secondary" onClick={() => navigate('/base/categories')}>
                Back to Categories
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
            <strong>Edit Category</strong>
          </CCardHeader>
          <CCardBody>
            <DocsExample href="forms/form-control">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <CForm>
                <div className="mb-3">
                  <CFormLabel htmlFor="name">Category Name</CFormLabel>
                  <CFormInput
                    type="text"
                    id="name"
                    placeholder="e.g., Electronics"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <CButton color="primary" onClick={handleSubmit}>
                  Update Category
                </CButton>
                <CButton
                  color="secondary"
                  onClick={() => navigate('/base/categories')}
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

export default EditCategory;
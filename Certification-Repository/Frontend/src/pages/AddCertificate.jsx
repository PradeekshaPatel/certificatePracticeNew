import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCerts } from '../context/CertContext';
import CertificateForm from '../components/CertificateForm';
import { toast } from 'react-hot-toast'; // ✅ New toast import

const AddCertificate = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addCertificate, updateCertificate, allCertificates, isLoading } = useCerts();
  const [searchParams] = useSearchParams();
  
  const editId = searchParams.get('edit');
  const isEditing = Boolean(editId);
  
  const [initialData, setInitialData] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Load certificate data for editing
  useEffect(() => {
    if (isEditing && editId) {
      const certificate = allCertificates.find(cert => cert.id === editId);
      if (certificate) {
        if (certificate.author.id !== user?.id) {
          toast.error('You can only edit your own certificates.');
          navigate('/my');
          return;
        }
        setInitialData(certificate);
      } else {
        toast.error('The certificate you are trying to edit does not exist.');
        navigate('/my');
      }
    }
  }, [isEditing, editId, allCertificates, user, navigate]);

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    
    try {
      if (isEditing) {
        const success = await updateCertificate(editId, formData);
        if (success) {
          toast.success('Certificate updated successfully!');
          navigate('/my');
        } else {
          throw new Error('Failed to update certificate');
        }
      } else {
        const success = await addCertificate(formData);
        if (success) {
          toast.success('Certificate added successfully!');
          navigate('/my');
        } else {
          throw new Error('Failed to add certificate');
        }
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error(error.message || 'Failed to save certificate.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/my');
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">
            Authentication Required
          </h2>
          <p className="text-neutral-600 mb-6">
            Please sign in to add or edit certificates.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  if (isEditing && !initialData && !isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-neutral-600">Loading certificate data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={handleCancel}
          className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Certificates
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg">
            <Check className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900">
            {isEditing ? 'Edit Certificate' : 'Add New Certificate'}
          </h1>
        </div>
        
        <p className="text-neutral-600">
          {isEditing 
            ? 'Update your certificate information and settings.'
            : 'Share your professional achievements with your colleagues.'
          }
        </p>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl border border-neutral-200 p-8"
      >
        <CertificateForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={formLoading}
        />
      </motion.div>
    </div>
  );
};

export default AddCertificate;

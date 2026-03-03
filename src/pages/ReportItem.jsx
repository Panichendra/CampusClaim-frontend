import React, { useState } from 'react';
import { Upload, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useDarkMode } from '../context/DarkModeContext';
import api from '../api/axios';
import { toast } from 'react-toastify';

const ReportItem = () => {
  const navigate = useNavigate();
  const { isDark } = useDarkMode();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: 'electronics',
    itemStatus: 'lost', // 'lost' or 'found'
    location: '',
    dateLost: '',
    color: '',
    contactPhone: '',
    images: [],
  });

  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + formData.images.length > 5) {
      setError('Maximum 5 images allowed');
      return;
    }
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = new FormData();
      data.append('itemName', formData.itemName);
      data.append('description', formData.description);
      data.append('category', formData.category);
      data.append('itemStatus', formData.itemStatus);
      data.append('location', formData.location);
      data.append('dateLost', formData.dateLost);
      data.append('color', formData.color);
      data.append('contactPhone', formData.contactPhone);

      formData.images.forEach(image => {
        data.append('images', image);
      });

      const res = await api.post('/items/report', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Item reported successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to report item');
    } finally {
      setLoading(false);
    }
  };

  const pageStyle = {
    background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)',
    color: isDark ? '#f9fafb' : '#111827',
  };

  const formContainerStyle = {
    background: isDark ? '#1f2937' : 'linear-gradient(to bottom right, #ffffff, #eff6ff, #dbeafe)',
    borderColor: isDark ? '#374151' : '#bfdbfe',
  };

  const labelStyle = {
    color: isDark ? '#9ca3af' : '#4b5563',
  };

  const inputStyle = {
    background: isDark ? '#111827' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
    borderColor: isDark ? '#374151' : '#bfdbfe',
    color: isDark ? '#f9fafb' : '#111827',
  };

  const errorStyle = {
    backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(254, 242, 242, 1)',
    borderColor: isDark ? '#991b1b' : '#fecaca',
    color: isDark ? '#fca5a5' : '#dc2626',
  };


  return (
    <div style={pageStyle} className="min-h-screen flex flex-col transition-colors duration-200">
      <Navbar />

      <div className="flex-1 px-4 py-8 sm:py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 mb-8 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <h1 style={{ color: isDark ? '#f9fafb' : '#111827' }} className="text-3xl sm:text-4xl font-bold mb-2">
            Report an Item
          </h1>
          <p style={{ color: isDark ? '#d1d5db' : '#6b7280' }} className="text-lg mb-8">
            Help others find their lost belongings or claim found items
          </p>

          {/* Error Message */}
          {error && (
            <div style={errorStyle} className="mb-6 p-4 border rounded-lg flex items-center gap-2">
              <X size={20} />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={formContainerStyle} className="border rounded-2xl p-4 sm:p-8 transition-colors duration-200">
            {/* Item Status */}
            <div className="mb-8">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-4">
                Item Status
              </label>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="itemStatus"
                    value="lost"
                    checked={formData.itemStatus === 'lost'}
                    onChange={handleChange}
                    className="w-4 h-4"
                  />
                  <span className="font-semibold">Lost Item</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="itemStatus"
                    value="found"
                    checked={formData.itemStatus === 'found'}
                    onChange={handleChange}
                    className="w-4 h-4"
                  />
                  <span className="font-semibold">Found Item</span>
                </label>
              </div>
            </div>

            {/* Item Name */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Item Name *
              </label>
              <input
                type="text"
                name="itemName"
                required
                value={formData.itemName}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
                placeholder="e.g., Mobile Phone, Wallet, Keys"
              />
            </div>

            {/* Category */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Category *
              </label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all appearance-none"
              >
                <option value="electronics">Electronics</option>
                <option value="accessories">Accessories</option>
                <option value="bags">Bags</option>
                <option value="clothing">Clothing</option>
                <option value="documents">Documents</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Description *
              </label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
                placeholder="Provide detailed description (model, brand, distinctive features, etc.)"
                rows="5"
              />
            </div>

            {/* Color */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Color
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
                placeholder="e.g., Black, Red, Silver"
              />
            </div>

            {/* Location */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
                placeholder="e.g., Library, Parking lot, Cafeteria"
              />
            </div>

            {/* Date */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Date Lost/Found *
              </label>
              <input
                type="date"
                name="dateLost"
                required
                value={formData.dateLost}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
              />
            </div>

            {/* Contact Phone */}
            <div className="mb-6">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-2">
                Contact Phone *
              </label>
              <input
                type="tel"
                name="contactPhone"
                required
                value={formData.contactPhone}
                onChange={handleChange}
                style={inputStyle}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all"
                placeholder="Your phone number"
              />
            </div>

            {/* Image Upload */}
            <div className="mb-8">
              <label style={labelStyle} className="block text-sm font-bold uppercase mb-4">
                Images (Max 5)
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index}`}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                      className="absolute top-2 right-2 text-white p-1 rounded-full hover:bg-opacity-75 transition-all"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ))}
              </div>

              <label style={inputStyle} className="border-2 border-dashed rounded-xl p-6 cursor-pointer hover:opacity-75 transition-opacity block text-center">
                <Upload size={32} className="mx-auto mb-2 text-blue-600" />
                <p className="font-semibold mb-1">Click to upload images</p>
                <p style={{ color: isDark ? '#9ca3af' : '#6b7280' }} className="text-sm">
                  Or drag and drop
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={formData.images.length >= 5}
                />
              </label>
              <p style={{ color: isDark ? '#6b7280' : '#9ca3af' }} className="text-xs mt-2">
                {formData.images.length}/5 images uploaded
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? 'Reporting...' : 'Report Item'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportItem;

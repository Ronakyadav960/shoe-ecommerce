// src/pages/AdminUpload.js
import React, { useState } from 'react';
import axios from 'axios';

const AdminUpload = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    size: '',
    image: null,
  });

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('brand', formData.brand);
    data.append('price', formData.price);
    data.append('size', formData.size);
    data.append('image', formData.image);

    try {
      await axios.post('http://localhost:5000/api/products', data);
      alert('Product uploaded successfully!');
    } catch (err) {
      console.error(err);
      alert('Upload failed!');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Upload New Shoe</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input type="text" name="name" placeholder="Shoe Name" onChange={handleChange} className="w-full mb-2 p-2 border" />
        <input type="text" name="brand" placeholder="Brand" onChange={handleChange} className="w-full mb-2 p-2 border" />
        <input type="number" name="price" placeholder="Price" onChange={handleChange} className="w-full mb-2 p-2 border" />
        <input type="text" name="size" placeholder="Size" onChange={handleChange} className="w-full mb-2 p-2 border" />
        <input type="file" name="image" onChange={handleChange} className="w-full mb-2" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Upload</button>
      </form>
    </div>
  );
};

export default AdminUpload;

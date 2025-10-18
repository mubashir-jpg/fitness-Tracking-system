import React, { useState } from 'react'
import UserAuth from './UserAuth';
import { useNavigate } from 'react-router-dom';


function Measurement() {
const navigator = useNavigate();
  const [form, setForm] = useState({
    weight: '',
    height: '',
    bmi: '',
    fat_percentage: '',
    measured_at: '',
  });

  const { http, user } = UserAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.id) {
      alert('You must be logged in');
      return  navigator('/login');
    }

   
    const payload = {
      user_id: user.id,
      weight: form.weight || null,
      height: form.height || null,
      bmi: form.bmi || null,
      fat_percentage: form.fat_percentage || null,
      measured_at: form.measured_at,
    };

    try {
      const token = JSON.parse(sessionStorage.getItem('token'));
      if (!token) {
        alert('Please log in');
        return;
      }

     await http.post('/measurements', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Measurement saved!');
      setForm({
        weight: '',
        height: '',
        bmi: '',
        fat_percentage: '',
        measured_at: '',
      });
      navigator('/dashboard')
    } catch (error) {
      console.error('Failed to save measurement:', error);
      alert('Error saving measurement');
    }
  };

  return (
    <>
    <form  className="max-w-md mx-auto mt-4 p-4  rounded">
      <h2 className="text-xl mb-4 font-bold">Add Measurement</h2>

      <label className="block mb-2">
        Weight (kg)
        <input
          type="number"
          name="weight"
          value={form.weight}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          step="any"
          min="0"
          placeholder="Optional"
        />
      </label>

      <label className="block mb-2">
        Height (cm)
        <input
          type="number"
          name="height"
          value={form.height}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          step="any"
          min="0"
          placeholder="Optional"
        />
      </label>

      <label className="block mb-2">
        BMI
        <input
          type="number"
          name="bmi"
          value={form.bmi}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          step="any"
          min="0"
          placeholder="Optional"
        />
      </label>

      <label className="block mb-2">
        Fat Percentage (%)
        <input
          type="number"
          name="fat_percentage"
          value={form.fat_percentage}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          step="any"
          min="0"
          placeholder="Optional"
        />
      </label>

      <label className="block mb-2">
        Measured At
        <input
          type="date"
          name="measured_at"
          value={form.measured_at}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
      </label>

      <button
        type="submit"
        className="bg-blue-600 w-full text-white py-2 px-4 rounded hover:bg-blue-700"
      onClick={handleSubmit}
      >
        Save Measurement
      </button>
    </form>

   </>
  )
}

export default Measurement
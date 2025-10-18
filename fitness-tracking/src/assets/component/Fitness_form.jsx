import React, { useState } from 'react';
import UserAuth from './UserAuth';
import { useNavigate } from 'react-router-dom';

function Fitness_form() {
  const  navigator = useNavigate();
  const [activity, setActivity] = useState({
    type: "Running",
    startTime: "",
    duration: "",
    distance: "",
    notes: ""
  });

  const { http, user } = UserAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setActivity((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   

    if (!user || !user.id) {
      alert("User not logged in. Please login again.");
      return navigator('/login');
    }

    const payload = {
  active_type: activity.type,      
  start_date: activity.startTime,   
  duration: activity.duration,
  distance: activity.distance,
  notes: activity.notes,
  user_id: user.id
};


    const cleanToken = () => {
      const tokenString = sessionStorage.getItem('token'); 
      return tokenString ? JSON.parse(tokenString) : null;
    };

    const token = cleanToken();

    if (!token) {
      alert("No token found. Please log in again.");
      return;
    }

    http.post('/fitnessforms', payload, {
      
      headers: {
        Authorization: `Bearer ${token}` 
     
      }
      
    }
  )
    
    .then((res) => {
      

      console.log("Activity saved:", res.data);
      alert('Activity saved successfully!');
      setActivity({
        type: "Running",
        startTime: "",
        duration: "",
        distance: "",
        notes: ""
      });

      navigator('/Goal')
    })
    
    .catch((err) => {
      console.error("Error saving activity:", err);
        console.log("Sending payload:", payload);
      alert('Failed to save activity.');
    });
  };

  return (
    <div className="max-w-xl  mx-auto mt-2 bg-white p-6 rounded  shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Log New Activity</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700">Activity Type</label>
          <select
            name="type"
            value={activity.type}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-indigo-500"
          >
            <option>Running</option>
            <option>Walking</option>
            <option>Cycling</option>
            <option>Swimming</option>
            <option>Gym</option>
          </select>
        </div>

   
        <div>
          <label className="block text-sm font-medium text-gray-700">Start Time</label>
          <input
            type="datetime-local"
            name="startTime"
            value={activity.startTime}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Duration (minutes)</label>
          <input
            type="number"
            name="duration"
            value={activity.duration}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-indigo-500"
            required
          />
        </div>


        <div>
          <label className="block text-sm font-medium text-gray-700">Distance (km)</label>
          <input
            type="number"
            name="distance"
            value={activity.distance}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Notes</label>
          <textarea
            name="notes"
            value={activity.notes}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-indigo-500"
          />
        </div>

       
        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Save Activity
          </button>
        </div>
      </form>
    </div>
  );
}

export default Fitness_form;

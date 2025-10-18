import React, { useEffect, useState } from 'react';
import UserAuth from './UserAuth';
import {  useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigator = useNavigate()
  const {http} = UserAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
   const cleanToken = () => {
      const tokenString = sessionStorage.getItem('token'); 
      return tokenString ? JSON.parse(tokenString) : null;
    };

    const token = cleanToken(); 

    if (!token) {
      alert("No token found. Please log in again.");
      return navigator('/login');
    }

    http.get('http://localhost:8000/api/dashboard-stats', {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    })
    .then(response => setStats(response.data))
    .catch(error => {
      console.error('Error fetching dashboard stats:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please log in again.');
      }
    });
  }, []);

  if (!stats) return <p className="text-center mt-10">Loading dashboard...</p>;

  const cards = [
    { title: 'Total Users', value: stats.total_users },
    { title: 'Your Measurements', value: stats.total_measurements },
    { title: 'Your Goals', value: stats.total_goals },
    { title: 'Your Insights', value: stats.total_ai_insights },
    { title: 'Your Fitness Forms', value: stats.total_fitness_forms },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-lg p-6 border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-700">{card.title}</h2>
<p className="text-3xl font-bold text-indigo-600 mt-2">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;


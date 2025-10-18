import React, { useState } from 'react';
import UserAuth from './UserAuth'; 
import { useNavigate } from 'react-router-dom';

function GoalForm() {
const navigator = useNavigate();
  const [goal, setGoal] = useState({
    goal_type: '',
    target_value: '',
    current_progress: '',
    deadline: '',
    status: 'active',  
  });

  const { http, user } = UserAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGoal(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.id) {
      alert("Please login first.");
      return;
    }

    const payload = {
      ...goal,
      user_id: user.id,
    };

    try {
      const token = JSON.parse(sessionStorage.getItem('token'));
      if (!token) throw new Error('No auth token found');

       await http.post('/goals', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Goal created successfully!');
    
      setGoal({
        goal_type: '',
        target_value: '',
        current_progress: '',
        deadline: '',
        status: 'active',
      });
      
      navigator('/measurement')
    } catch (error) {
      console.error('Error creating goal:', error);
      alert('Failed to create goal');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 mt-4 bg-white rounded  shadow">
      <h2 className="text-xl font-bold mb-4 text-center">Create Goal</h2>
      <form className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">Goal Type *</label>
          <input
            type="text"
            name="goal_type"
            value={goal.goal_type}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
            placeholder="e.g. Weight Loss"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Target Value *</label>
          <input
            type="text"
            name="target_value"
            value={goal.target_value}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
            placeholder="e.g. 70kg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Current Progress</label>
          <input
            type="text"
            name="current_progress"
            value={goal.current_progress}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="e.g. 75kg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Deadline</label>
          <input
            type="date"
            name="deadline"
            value={goal.deadline}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            name="status"
            value={goal.status}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        onClick={handleSubmit}
        >
          Create Goal
        </button>
      </form>
    </div>
  );
}

export default GoalForm;

import React, { useState } from 'react';
import UserAuth from './UserAuth';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { http, settoken } = UserAuth();

    const formHandle = async (e) => {
        e.preventDefault();
        http.post('/login', { email, password }).then((res) => {
           settoken( res.data.access_token,res.data.user); 
        });
    };

    return (
        <>
            <div className="max-w-md mx-auto mt-6 bg-white p-6 rounded  shadow">
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

                <form onSubmit={formHandle}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full mt-1 p-2 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
             <input
  id="password"
  type="password"
  name="password"
  required
  autoComplete="off"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-2 mt-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
/>
</div>

                    <div className="mt-6">
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700"
                        >
                            Log In
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default Login;

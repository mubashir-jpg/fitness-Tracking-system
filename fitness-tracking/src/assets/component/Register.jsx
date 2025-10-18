import React, { useState } from 'react';
import UserAuth from './UserAuth';
import { useNavigate } from 'react-router-dom';
function Register() {
    const navgator = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const { http } = UserAuth();

    const formHandle = async (e) => {
        e.preventDefault();

        http.post("/register", {
            name,
            email,
            password,
            password_confirmation: passwordConfirmation
        }).then((res) => {
            console.log(res.data)
        });
              alert(' created successfully!');
        navgator('/login')


    };

    return (
        <div className="max-w-md mx-auto mt-5 p-6 rounded shadow bg-white">
            <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

            <form onSubmit={formHandle}>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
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

                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Confirm_Password
                    </label>
                    <input
                        type="password"
                        name="password_confirmation"
                    
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        required
                          autoComplete="off"
                        className="w-full p-2 mt-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mt-6">
                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
                    >
                        Register
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Register;

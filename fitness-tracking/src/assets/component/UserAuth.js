import axios from "axios";
import {  useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserAuth() {
  const navigator = useNavigate();

  const gettoken = () => {
    const tokenstring = sessionStorage.getItem('token');
   const tokenuser = JSON.parse(tokenstring);
   return tokenuser
  };

  const getuser = () => {
    const userstring = sessionStorage.getItem('user');
    const usertoken = JSON.parse(userstring);
    return usertoken
  };

  const [token, settoken] = useState(gettoken());
  const [user, setuser] = useState(getuser());

  const savetoken = (token, user) => {
    sessionStorage.setItem('token', JSON.stringify(token));
    sessionStorage.setItem('user', JSON.stringify(user));
    settoken(token);
    setuser(user);
    navigator('/fitness_form');
  };

  const http = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return {
    http,
    settoken: savetoken,
    token,
    user,
    gettoken,
  };
}

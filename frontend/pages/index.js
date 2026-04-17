
import { useState, useEffect } from 'react';

const API = "https://TU-BACKEND.onrender.com";

export default function Home() {
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [user,setUser]=useState(null);
  const [top,setTop]=useState([]);

  const login = async () => {
    const res = await fetch(API + '/login',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username,password})
    });
    const data = await res.json();
    if(data.username){
      setUser(data.username);
      loadTop();
    }
  };

  const register = async () => {
    await fetch(API + '/register',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username,password})
    });
    alert('Registrado');
  };

  const loadTop = async () => {
    const res = await fetch(API + '/top');
    const data = await res.json();
    setTop(data);
  };

  const sendLike = async () => {
    await fetch(API + '/like',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username:user})
    });
    loadTop();
  };

  useEffect(()=>{ if(user) loadTop(); },[user]);

  if(!user){
    return (
      <div style={{background:'#000',color:'#fff',height:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
        <h1 style={{color:'#22c55e'}}>BoostSpeed</h1>
        <input placeholder="user" onChange={e=>setUsername(e.target.value)} />
        <input placeholder="pass" type="password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
        <button onClick={register}>Register</button>
      </div>
    )
  }

  return (
    <div style={{background:'#000',color:'#fff',minHeight:'100vh',padding:'20px'}}>
      <h1 style={{color:'#22c55e'}}>Dashboard</h1>
      <button onClick={sendLike}>+ Likes</button>

      <h2>Top</h2>
      {top.map((u,i)=>(
        <div key={i}>{i+1}. {u.username} - {u.likes}</div>
      ))}
    </div>
  )
}

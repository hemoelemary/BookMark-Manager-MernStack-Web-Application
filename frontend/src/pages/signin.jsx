import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

function Signin() {
  const navigate = useNavigate()
  const [err,setError]=useState('')
  const submitHandler = async(e)=>{
    e.preventDefault();
    setError('');
    const formdata = new FormData(e.target);
    const payload = Object.fromEntries(formdata)
    try{
      const response = await fetch(`${API_URL}/api/login`,{
        method:"POST",
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(payload),
        credentials:'include'
            })
      const data = await response.json()
      if(response.ok){
        navigate('/')
      }else{
        setError(data.message)
      }      
    }catch(err){
      console.log(err)
    }

  }
  return (
    <div className='flex justify-between  items-center w-full h-full'>
      <div className='w-full h-full flex flex-col justify-center items-center'>
        <div className='border border-2 rounded-3xl p-20 my-2'>
            <h4>{err}</h4>
            <form method='POST' onSubmit={submitHandler} className='flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl font-bold text-yellow-400'>Sign in</h1>
              <label htmlFor="email" className='font-bold text-center text-xl'>Email:</label>
              <input name='email' type='email' id='name' />
              <label htmlFor="password" className='font-bold text-center'>Password</label>
              <input name='password' type='password' id='password' />
              <button type="submit" className='bg-yellow-400 text-white rounded-full p-2 my-2'>Sign In</button>
            </form>
        </div>
      </div>
      <div className='h-full w-full hidden md:block' style={{backgroundImage:"url('https://brandio.io/envato/iofrm/html/images/graphic15.svg')",backgroundPosition:'center center',backgroundSize:'cover',backgroundRepeat:'no-repeat'}}>

      </div>
    </div>
  )
}

export default Signin
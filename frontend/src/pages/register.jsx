import React from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../config';
function Register() {
  const navigate = useNavigate('/login');
  const submitHandler = async (e)=>{
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    try{
      const response = await fetch(`${API_URL}/api/register`,{
        method:"POST",
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok){
        navigate('/signin')
      }else{
        console.log(data)
      }

    }catch(err){
      console.log(err)
    }
    
  }
  return (
    <div className='flex justify-between  items-center w-full h-full'>
      <div className='w-full h-full flex flex-col justify-center items-center'>
        <div className='border border-2 rounded-3xl p-20 my-2 '>
            <form onSubmit={submitHandler} method='POST' className='flex justify-center items-center flex-col gap-5'>
              <h1 className='text-3xl font-bold text-yellow-400'>Sign Up</h1>
              <label htmlFor="name" className='font-bold text-center text-xl'>Name</label>
              <input name='name' type='text' id='name' />
              <label htmlFor="email" className='font-bold text-center text-xl'>Email:</label>
              <input name='email' type='email' id='email' />
              <label htmlFor="password" className='font-bold text-center'>Password</label>
              <input name='password' type='password' id='password' />
              <button type="submit" className='bg-yellow-400 text-white rounded-full p-2 my-2'>Sign Up</button>
            </form>
        </div>
      </div>
      <div className='h-full w-full hidden md:block' style={{backgroundImage:"url('https://brandio.io/envato/iofrm/html/images/graphic15.svg')",backgroundPosition:'center center',backgroundSize:'cover',backgroundRepeat:'no-repeat'}}>

      </div>
    </div>
  )
}

export default Register
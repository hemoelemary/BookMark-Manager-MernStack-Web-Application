import React from 'react'
import { useState,useEffect } from 'react';
import {Link} from 'react-router-dom';
import { API_URL } from '../config';
function Home() {
  const [m,setM]= useState({name:'',email:''});
  const [log,isLoggedIn]=useState(false);
  const [loading,isLoading]=useState(true);
  const [userId,setId]=useState('')
  const [bookmarks,setMarks]=useState([])
  const [message,Setmessage]=useState('')
  useEffect(()=>{
    fetch(`${API_URL}/api/me`,{credentials:'include'})
    .then(async (response)=>{
      
      const data= await response.json()
      if(response.ok){
        console.log(data)
        setM(data.user);
        setId(data.id);
        isLoading(false);
        isLoggedIn(true);
      }else{
        isLoggedIn(false)
      }
    })
  },[]);
  useEffect(()=>{
    fetch(`${API_URL}/api/bookmark/get`,{credentials:'include'})
    .then(async(response)=>{
      if(response.ok){
        const data = await response.json();
        const bookmarks = data.all;
        console.log(bookmarks)
        setMarks(bookmarks);
      }else{
        console.log('error')
      }
    })
  },[message])

  const bookmarkposthandler = (e)=>{
    e.preventDefault();
    Setmessage('')
    const formdata = new FormData(e.target);
    const entries = Object.fromEntries(formdata);
    fetch(`${API_URL}/api/bookmark/add`,{
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify(entries),
      method:'POST',
      credentials:'include'
    }).then(response=>{
      if(response.ok){
      Setmessage('Bookmark Created Successfully')
        
      }else{
        Setmessage('Error occured')
      }
    })
  }
  if(log){
    const link = `/bookmarks/user/${userId}`
    return (
      <>
      <div className='flex flex-col justify-between gap-15 flex-grow w-full items-center '>
        <div className='shadow-2xl fo font-bold border-2 p-5 bg-yellow-300'>
            Welcome {m.name}
        </div>
        <Link to={link}>
          Share it
        </Link>
        <div id='control'>
          <form onSubmit={bookmarkposthandler} className='flex justify-between gap-2 p-10 flex-col flex-wrap fo items-center shadow-2xl'>
            <h1>{message?message:''}</h1>
            <label htmlFor="title">Title</label> 
            <input type='text' name='title' id='title' />
            <label htmlFor="title">Link</label>
            <input type='text' name='link' />
            <label htmlFor="title">Description</label>
            <input type='text' name='description' />
            <button type='submit' className='bg-yellow-300 p-2 rounded-full'>Add BookMark</button>
          </form>
        </div>
      </div>
      <div className='flex shadow-2xl text-center justify-center my-7 bg-yellow-300 w-1/2 mx-auto fo items-center'>
          Your Saved Bookmarks
      </div>
      <div className='flex p-10  justify-center items-center gap-10'>
        {bookmarks.map((v)=>{            
            return(
            <>
            <div className='flex flex-col py-2 px-20 gap-2 md:w-1/4 shadow-2xl rounded-xl border justify-center items-center'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width='50px'>
                  <path d="M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z"/>
                </svg>
                <h1>{v.title}</h1>
                <p className='text-center'>{v.description}</p>
                <a href={v.link} className='bg-yellow-300 text-center rounded-full px-10'>Visit Link</a>
            </div>
            </>
            )
        })
        }
      </div>
      </>
    )
  }else{
    return (
      <>
        Please Log In
      </>
    )
  }
}

export default Home
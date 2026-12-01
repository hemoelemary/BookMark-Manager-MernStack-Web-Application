import React, { useEffect,useState } from 'react'
import { Link,useLocation,useNavigate } from 'react-router-dom'
import { API_URL } from '../config';

function Nav() {
  const navigate = useNavigate();
  const path = useLocation();
  const [log,isLoggedIn]=useState(false);
  useEffect(()=>{
    fetch(`${API_URL}/api/me`,{credentials:'include'}).then(response=>{
        if(response.ok){
            isLoggedIn(true);
        }else{
            isLoggedIn(false);
        }
    })
  },[path.pathname])
  const LogOutHandler=async()=>{
    console.log('logging out')
    try{
        const f = await fetch(`${API_URL}/api/logout`,{
            method:'POST'
            ,headers:{
                'Content-Type':'application/json'
            }
            ,credentials:'include'
        });
        console.log('fetch done')
        const m = await f.json();
        if (f.ok){
            isLoggedIn(false);
            console.log('logged out')
            navigate('/signin')        
        }else{
            console.log('failed')
        }    
    }catch(err){
        console.log(err)
    }
  }

  return (
    <div className='flex justify-between p-5 bg-white items-center'>
        <div className="logo text-2xl">BookMark</div>
        <ul className='flex justify-around gap-2 items-center'>
            <li>
                <Link to='/'>
                    Home
                </Link>
            </li>
            {
            log?<>
                <li>
                    <button onClick={LogOutHandler}>
                        Log Out
                    </button>
                    
                </li>
            </>:<>
            <li>
                <Link to='/signin'>
                    Sign In
                </Link>
            </li>
            <li>
                <Link to='/signup'>
                    Sign Up
                </Link>
            </li>
            </>
            }
        </ul>
    </div>
  )
}

export default Nav;
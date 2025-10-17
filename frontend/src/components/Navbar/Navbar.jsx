import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom';

export default function Navbar() {

    const [menu,setMenu] = useState("home");
    const navigate = useNavigate();
    

  return (
    <div className='navbar'>
      <img src={assets.logo} alt="" className="logo"  onClick={()=>{setMenu("home"); navigate("/home")}} />
      <ul className="navbar-menu">
        <li onClick={()=>{setMenu("home"); navigate("/home")}} className={menu==="home"?"active":""}>home</li>
        <li onClick={()=>{setMenu("menu"); navigate("/menu")}} className={menu==="menu"?"active":""}>menu</li>
        <li onClick={()=>{setMenu("mobile-app"); navigate("/mobile-app")}} className={menu==="mobile-app"?"active":""}>mobile-app</li>
        <li onClick={()=>{setMenu("contact"); navigate("/contact")}} className={menu==="contact"?"active":""}>contact us</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <img src={assets.basket_icon} alt="" />
          <div className="dot"></div>
        </div>
        <button>sign in</button>
      </div>
    </div>
  )
}

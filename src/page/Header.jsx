import React from 'react'
import Logo from "../img/Logo.png"
import { Button } from '@mui/material'
import user from "../img/User Profile.png"
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <div className='max-w-[1440px] mx-auto mt-[35px]'>
        
<section className='flex items-center justify-between'>
<Link to="/">
<img src={Logo} alt="" />
</Link>
<section className='text text-[30px] p-[10px]  w-[800px] h-[60px] bg-gray-700 rounded-[12px] flex justify-between'>
<Link to="/privacy">
<p className='text-white ml-[20px]'>Privacy</p>
</Link>
<p className='text-white ml-[20px]'>Destination</p>
<p className='text-white ml-[20px]'>About</p>
<p className='text-white ml-[20px]'>Contact</p>
</section>
<section className='flex items-center gap-[20px] '>
    <Button
        variant="contained"
        sx={{
          background: "linear-gradient(90deg, #ff00cc, #b300ff)",
          color: "#fff",
          padding: "14px 50px",
          fontSize: "20px",
          textTransform: "none",
          borderRadius: "0px",
          position: "relative",
          boxShadow: "none",
          overflow: "visible",

          "&::before": {
            content: '""',
            position: "absolute",
            top: "-6px",
            left: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "-6px",
            right: "-6px",
            width: "100%",
            height: "100%",
            border: "2px solid #ff00ff",
            zIndex: -1,
          },

          "&:hover": {
            background: "linear-gradient(90deg, #ff00cc, #b300ff)",
            boxShadow: "0 0 20px #ff00ff",
          },
        }}
      >
        Explore More
      </Button>
    <Link to="/user">
    
    <img src={user}   alt="" />
    </Link>
</section>
</section>

    </div>
  )
}

export default Header
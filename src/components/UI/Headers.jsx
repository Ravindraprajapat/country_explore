import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
 import { GiHamburgerMenu } from "react-icons/gi";
const Headers = () => {
   const [show,setShow] = useState(false);
  const handleButtonToggle = () => {
     return setShow(!show)
  }

  return (
    <div className='container header'>
      <div className='grid navbar-grid'>
        
        {/* Logo left aligned */}
        <div className='Logo'>
          <NavLink to='/'>
            <h1 className='text-4xl font-bold'>WordAtlas</h1>
          </NavLink>
        </div>

        {/* Navigation right aligned */}
        <nav className={show ? "menu-mobile" : "menu-web"}>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/country">Country</NavLink></li>
          </ul>
        </nav>
         <div className="ham-menu">
          <button onClick={handleButtonToggle}>
              <GiHamburgerMenu />
          </button>
         </div>
      </div>
    </div>
  )
}

export default Headers




// import React from 'react'
// import { NavLink } from 'react-router-dom'

// const Headers = () => {
//   return (
//     <div className='container header m-auto'>
//       <div className='grid navbar-grid'>
//         <div className='Logo m-auto'>
//           <NavLink to='/'>
//             <h1 className=' text-4xl font-bold'>WordAtlas</h1>
//           </NavLink>
//         </div>
//         <nav>
//             <ul>
//                 <li>
//                     <NavLink to="/">Home</NavLink>
//                 </li>
//                 <li>
//                     <NavLink to="/about">About</NavLink>
//                 </li>
//                 <li>
//                     <NavLink to="/contact">Contact</NavLink>
//                 </li>
//                 <li>
//                     <NavLink to="/country">Country</NavLink>
//                 </li>
//                  <li>
//                     <NavLink to="/">Home</NavLink>
//                 </li>
                
//             </ul>
//         </nav>
//       </div>
//     </div>
//   )
// }

// export default Headers

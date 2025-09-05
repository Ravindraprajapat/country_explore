import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const ErrorPage = () => {
    const error = useRouteError();
   
  return ( <div>
    <h1 className=' text-6xl'>Oops! An Error occurred.</h1>
    { error && <p className='text-4xl'> {error.data}
        <br />
        { error.status}
    </p> 
      }
      <NavLink to="/">
        <button>Go to Home</button>
      </NavLink>
    </div>
  )
}

export default ErrorPage
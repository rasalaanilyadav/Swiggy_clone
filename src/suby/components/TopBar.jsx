import React from 'react'
import { Link } from 'react-router-dom'

const TopBar = () => {
  return (
    <div>
    <section className="topBarSection">
        <div className="companyTitle">
          <Link to='/' className='link'>
            <h2>SUBY</h2>
          </Link>
        </div>
        <div className="searchBar"></div>
        <input type="text" placeholder='Search...' />
        <div className="userAuth">
            Login/SignUp
        </div>
    </section>


    </div>
  )
}

export default TopBar

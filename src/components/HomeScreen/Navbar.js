import React from 'react'

const Navbar = () => {
  return (
    <div className='col-md-12'>
        <nav className='navbar d-flex justify-content-end'>
            <ul className='nav ml-auto'>
                <li className='nav-item'>
                    <a href='/' className='nav-link text-dark'>Gmail</a>
                </li>
                <li className='nav-item'>
                    <a href='/' className='nav-link text-dark'>Images</a>
                </li>
                <li className='nav-item'>
                    <a href='/' className='nav-link text-dark'>
                        <i className='fa fa-th'></i>
                    </a>
                </li>
                <li className='nav-item'>
                    <a href='/' className='nav-link text-dark'>
                        <i className='fa-solid fa-user'></i>
                    </a>
                </li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar

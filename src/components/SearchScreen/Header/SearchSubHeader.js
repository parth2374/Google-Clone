import React from 'react'
import { Link } from 'react-router-dom'

const SearchSubHeader = () => {
  return (
    <div className='container-fluid px-5 mt-2 border-bottom'>
        <div className='col-md-6' style={{ marginLeft: '8%' }}>
            <ul className='nav ms-4'>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa fa-search me-2'></i>
                        All
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa fa-location me-2'></i>
                        Maps
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa fa-play me-2'></i>
                        Videos
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa-regular fa-newspaper me-2'></i>
                        News
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa fa-image me-2'></i>
                        Images
                    </Link>
                </li>
                <li className='nav-item'>
                    <Link
                        to={'/'}
                        className='d-flex align-items-center nav-link justify-content-between text-dark'
                    >
                        <i className='fa fa-bars me-2'></i>
                        More
                    </Link>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default SearchSubHeader

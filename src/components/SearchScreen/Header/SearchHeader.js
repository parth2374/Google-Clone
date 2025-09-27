import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SearchHeader = ({ searchTerm, setSearch, openVoiceSearch }) => {

    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        setSearchText(searchTerm);
    }, [searchTerm]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if(/^[a-zA-z0-9].*/.test(searchText) || /^[a-zA-z0-9]+" ".*/.test(searchText)) {
            setSearch(searchText);
        }
    };

    const handleButton = (e) => { 
        if(/^[a-zA-z0-9].*/.test(searchText) || /^[a-zA-z0-9]+" ".*/.test(searchText)) {
            setSearch(searchText);
        }
    };

    const clearInput = () => {
        setSearchText('');
    }

  return (
    <div className='col-md-12 py-3 d-flex align-items-center mt-3'>
      <Link to={'/'} className='ms-4'>
        <img 
            src='https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png'
            alt='Google Logo'
            height='30'
        />
      </Link>

      <div className='col-md-6 ms-5 rounded d-flex align-items-center justify-content-between border ml-2'>
        <form style={{ width: "87%" }} onSubmit={handleSubmit}>
            <input 
                type='text' 
                value={searchText} 
                onChange={(e) => setSearchText(e.target.value)}
                className='form-control border-0 me-2' 
                style={{ outline: "none", boxShadow: "none" }} />
        </form>

        {searchText ? <i className='fa fa-times me-4' style={{ cursor: 'pointer' }} onClick={clearInput}></i>: null}

        <i className='fa fa-microphone me-4' onClick={() => openVoiceSearch()} style={{ cursor: 'pointer' }}></i>
        <i className='fa fa-search me-3' onClick={handleButton} style={{ cursor: 'pointer' }}></i>
      </div>

      <ul className='nav ml-auto ms-5 me-5 d-flex align-items-center justify-content-end'>
        <li className='nav-item ms-5'>
            <a href='/' alt='apps' className='nav-link'>
                <div className='ms-5'>
                    <div className='ms-5'>
                        <div className='ms-5'>
                            <div className='ms-5'>
                                <div className='ms-4'>
                                    <i className='fa fa-th ms-5' style={{ color: '#000' }}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>
        </li>
        <li className='nav-item'>
            <a href='/' alt='apps' className='nav-link'>
                <i className='fa fa-user' style={{ color: '#000' }}></i>
            </a>
        </li>
      </ul>
    </div>
  )
}

export default SearchHeader

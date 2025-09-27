import React, { useState } from 'react'

const HomeScreen = ({ setSearch, openVoiceSearch }) => {
    // Input
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if(/^[a-zA-z0-9].*/.test(input) || /^[a-zA-z0-9]+" ".*/.test(input)) {
            setSearch(input);
        }
    };

    const handleButton = (e) => { 
        if(/^[a-zA-z0-9].*/.test(input) || /^[a-zA-z0-9]+" ".*/.test(input)) {
            setSearch(input);
        }
    };

    const clearInput = () => {
        setInput('');
    }

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-12 d-flex flex-column align-items-center justify-content-center mt-5'>
                    <img
                        src='https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png'
                        alt="Google Icon"
                        className='mx-auto mt-3 mb-5'>    
                    </img>

                    <div className='rounded-pill formDiv mb-5 col-md-6 mx-auto border d-flex align-items-center justify-content-between py-1'>
                        <i className='fa fa-search mx-1 me-3 ms-4'></i>
                        <form style={{ width: '100%' }} className='ml-2' onSubmit={handleSubmit}>
                            <input
                                type='text'
                                className='form-control border-0'
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                style={{
                                    boxShadow: 'none !important',
                                    outline: 'none !important'
                                }}
                            />
                        </form>
                        {input ? <i className='fa fa-times mx-1 ms-3' style={{cursor: "pointer"}} onClick={clearInput}></i> : null}
                        <button type='button' onClick={() => openVoiceSearch()} className='btn mx-1'>
                            <i className='fa fa-microphone me-1'></i>
                        </button>
                    </div>

                    <div className='btns mx-auto text-center'>
                        <button 
                            type='button' 
                            className='btn btn-light btn-default mx-1'
                            onClick={handleButton}
                        >
                            Google Search
                        </button>
                        <button type='button' className='btn btn-light btn-default mx-1'>
                            I'm Feeling Lucky
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomeScreen
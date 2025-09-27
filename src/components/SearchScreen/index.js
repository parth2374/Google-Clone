// dont use history.push
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import SearchData from './searchData';

const SearchScreen = ({searchTerm, googleData, setSearch, openVoiceSearch}) => {
    const history = useNavigate();
    
    useEffect(() => {
        if(searchTerm === '' || googleData === '{}') {
            history('/');
        }
        // eslint-disable-next-line
    }, [searchTerm]);

    return (
        <>
            <Header searchTerm={searchTerm} setSearch={setSearch} openVoiceSearch={openVoiceSearch} />
            <div className='container'>
                <div className='row'>
                    <SearchData googleData={googleData} />
                </div>
            </div>
        </>
    )
}

export default SearchScreen
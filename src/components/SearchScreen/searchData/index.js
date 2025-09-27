import React from 'react'
import Data from './Data';

const SearchData = ({ googleData }) => {
  return (
    <>
      <div className='col-md-12 py-3 p-5 ml-1'>
        <p className='small text-dark'>
          All {googleData?.searchInformation.formattedTotalResults} results found in {googleData?.searchInformation.formattedSearchTime} seconds
        </p>

        {
          googleData?.items.map((data, id)=>(
            <Data data={data} key={id}/>
          ))
        }
      </div>
    </>
  )
}

export default SearchData;

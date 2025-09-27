import React from 'react'
import { Link } from 'react-router-dom'

const Data = ({ data }) => {
  return (
    <div className='col-md-12'>
      <Link className='text-decoration-none' to={data.displayLink}>{data.displayLink}</Link> {" "} <i className='fa fa-angle-down'></i>
      <Link className='text-decoration-none' to={data.formattedUrl}><h4>{data.title}</h4></Link>
      <p>{data.snippet}</p>
    </div>
  )
}

export default Data

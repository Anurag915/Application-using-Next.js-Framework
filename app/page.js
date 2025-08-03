"use client"
import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
const page = () => {
  const [images, setimages] = useState([])
  useEffect(() => {
    getImages();
  }, [])
  const getImages = async () => {
    try {
      const response = await axios.get('https://picsum.photos/v2/list');
      const data= response.data;
      setimages(data);
      console.log(data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  return (
    <>
      <button onClick={getImages} className='bg-blue-500 text-white p-2 rounded'>Get Images</button>  
      <div className='grid grid-cols-3 gap-4 mt-4'>
        {/* {images.map((image, index) => (
          <img key={index} src={image.download_url} alt={`Image ${index}`} className='w-full h-auto' />
        ))} */}
        {
          images.map((ele,i)=>{
            return <img key={i} src={ele.download_url} className='w-100 h-100 auto'/>
          })
        }
      </div>
      <h1 className='text-2xl font-bold mt-4'>Image Gallery
      </h1>


    </>
  )
}

export default page
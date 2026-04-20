import React from 'react'
import { MdOutlineDriveFolderUpload } from "react-icons/md";

function FileUploader({ uploadImages }) {
    function handleChange(e){
        uploadImages(e.target.files);
    }

    return (
        <>
            <form action={''} className='border-2 border-gray-300 border-dashed rounded-lg min-h-52 mt-6 mb-3 flex items-center justify-center flex-col'>
                <MdOutlineDriveFolderUpload className='text-5xl text-gray-300' />
                <h2 className='font-semibold'><span className='text-blue-600'>Drag & Drop</span> files here</h2>
                <p className='text-gray-400'>or</p>
                <input
                    type="file"
                    name="myfile"
                    onChange={handleChange}
                    multiple
                    className='bg-gray-200 mt-2 py-2 px-5 rounded-lg cursor-pointer hover:bg-gray-300 transition-all duration-200'
                />
            </form>
        </>
    )
}

export default FileUploader
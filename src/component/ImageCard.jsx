import React from 'react'
import { FaCircleXmark } from "react-icons/fa6";
import { RiEdit2Line } from "react-icons/ri";

function ImageCard({ item, deleteImage, renameImage }) {
    const cleanName = item.name.split(".").slice(0, -1).join(".") || item.name;

    return (
        <div key={item.id} className='border border-gray-200 rounded-lg p-2 relative'>
            <button
                onClick={() => deleteImage(item.id)}
                className='cursor-pointer text-lg absolute right-3 top-3 text-white hover:text-red-600'
            >
                <FaCircleXmark />
            </button>
            <img
                src={item.preview}
                alt={item.name}
                className='w-full h-32 object-cover rounded-lg'
            />
            <div className="pt-2">
                <div className="flex justify-between items-center">
                    <input
                        value={cleanName}
                        onChange={(e) => renameImage(item.id, e.target.value)}
                        className='font-semibold text-sm truncate w-full'
                    />
                    <button className='cursor-pointer mr-2 hover:text-blue-600'>
                        <RiEdit2Line />
                    </button>
                </div>
                <p className='text-xs text-gray-400'>
                    size: {(item.size / (1024 * 1024)).toFixed(2)} MB
                </p>
                <p className='text-xs text-gray-400'>
                    type: {item.type}
                </p>
            </div>
        </div>
    )
}

export default ImageCard
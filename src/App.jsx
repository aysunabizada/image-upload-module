import { useState } from 'react';
import { MdOutlineFileUpload, MdOutlineDriveFolderUpload } from "react-icons/md";
import { FaCircleXmark } from "react-icons/fa6";
import { RiEdit2Line } from "react-icons/ri";
import './App.css'

function App() {
    return (
        <div className='flex items-center justify-center px-3 py-6'>
            <div className='w-[50rem] bg-white shadow rounded-lg p-4'>
                <div className="flex gap-2 items-center text-lg font-semibold">
                    <MdOutlineFileUpload className='text-xl' />
                    <h2>Appload and attach files</h2>
                </div>
                <p className='text-gray-400 text-xs italic'>Attachments will be appear down there...</p>
                <div className='border-2 border-gray-300 border-dashed rounded-lg min-h-52 mt-6 mb-3 flex items-center justify-center flex-col gap-2'>
                    <MdOutlineDriveFolderUpload className='text-5xl text-gray-300' />
                    <p className='font-semibold'><span className='text-blue-600'>Drag & Drop</span> files here</p>
                    <button className='bg-gray-200 mt-2 py-2 px-5 rounded-lg cursor-pointer hover:bg-gray-300 transition-all duration-200'>Choose Files</button>
                </div>
                <div className=''>
                    <h2 className='font-semibold my-1'>Uploaded Files</h2>
                    <div className="font-semibold mb-2">
                        <button className='bg-gray-200 mt-2 py-1.5 px-4 rounded-lg cursor-pointer text-sm hover:bg-gray-300 transition-all duration-200'>Select All</button>
                        <button className='bg-red-500 mt-2 py-1.5 px-4 rounded-lg cursor-pointer text-sm hover:bg-red-600 text-white transition-all duration-200 ml-2'>Delete All</button>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 grid-cols-2">
                        <div className='border border-gray-200 rounded-lg p-2 my-2 relative'>
                            <button className='cursor-pointer text-lg absolute rounded-lg right-3 top-3 text-white hover:text-red-600'><FaCircleXmark /></button>
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAxQZiVy4YZuaN1zO0-h3Fn7p3aTeYYIayQg&s"
                                alt=""
                                className='w-full h-28 object-cover rounded-lg'
                            />
                            <div className="pt-2">
                                <div className="flex justify-between items-center">
                                    <p className='font-semibold text-sm truncate'>CatsImage.jpg</p>
                                    <button title='Rename' className='cursor-pointer mr-2 hover:text-blue-600'><RiEdit2Line /></button>
                                </div>
                                <p className='text-xs text-gray-400'>size: 10 mb, </p>
                                <p className='text-xs text-gray-400'>type: image/jpg</p>
                            </div>
                        </div>
                        <div className='border border-gray-200 rounded-lg p-2 my-2 relative'>
                            <button className='cursor-pointer text-lg absolute rounded-lg right-3 top-3 text-white hover:text-red-600'><FaCircleXmark /></button>
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAxQZiVy4YZuaN1zO0-h3Fn7p3aTeYYIayQg&s"
                                alt=""
                                className='w-full h-28 object-cover rounded-lg'
                            />
                            <div className="pt-2">
                                <div className="flex justify-between items-center">
                                    <p className='font-semibold text-sm truncate'>CatsImage.jpg</p>
                                    <button title='Rename' className='cursor-pointer mr-2 hover:text-blue-600'><RiEdit2Line /></button>
                                </div>
                                <p className='text-xs text-gray-400'>size: 10 mb, </p>
                                <p className='text-xs text-gray-400'>type: image/jpg</p>
                            </div>
                        </div>
                        <div className='border border-gray-200 rounded-lg p-2 my-2 relative'>
                            <button className='cursor-pointer text-lg absolute rounded-lg right-3 top-3 text-white hover:text-red-600'><FaCircleXmark /></button>
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAxQZiVy4YZuaN1zO0-h3Fn7p3aTeYYIayQg&s"
                                alt=""
                                className='w-full h-28 object-cover rounded-lg'
                            />
                            <div className="pt-2">
                                <div className="flex justify-between items-center">
                                    <p className='font-semibold text-sm truncate'>CatsImage.jpg</p>
                                    <button title='Rename' className='cursor-pointer mr-2 hover:text-blue-600'><RiEdit2Line /></button>
                                </div>
                                <p className='text-xs text-gray-400'>size: 10 mb, </p>
                                <p className='text-xs text-gray-400'>type: image/jpg</p>
                            </div>
                        </div>
                        <div className='border border-gray-200 rounded-lg p-2 my-2 relative'>
                            <button className='cursor-pointer text-lg absolute rounded-lg right-3 top-3 text-white hover:text-red-600'><FaCircleXmark /></button>
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAxQZiVy4YZuaN1zO0-h3Fn7p3aTeYYIayQg&s"
                                alt=""
                                className='w-full h-28 object-cover rounded-lg'
                            />
                            <div className="pt-2">
                                <div className="flex justify-between items-center">
                                    <p className='font-semibold text-sm truncate'>CatsImage.jpg</p>
                                    <button title='Rename' className='cursor-pointer mr-2 hover:text-blue-600'><RiEdit2Line /></button>
                                </div>
                                <p className='text-xs text-gray-400'>size: 10 mb, </p>
                                <p className='text-xs text-gray-400'>type: image/jpg</p>
                            </div>
                        </div>
                        <div className='border border-gray-200 rounded-lg p-2 my-2 relative'>
                            <button className='cursor-pointer text-lg absolute rounded-lg right-3 top-3 text-white hover:text-red-600'><FaCircleXmark /></button>
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAxQZiVy4YZuaN1zO0-h3Fn7p3aTeYYIayQg&s"
                                alt=""
                                className='w-full h-28 object-cover rounded-lg'
                            />
                            <div className="pt-2">
                                <div className="flex justify-between items-center">
                                    <p className='font-semibold text-sm truncate'>CatsImage.jpg</p>
                                    <button title='Rename' className='cursor-pointer mr-2 hover:text-blue-600'><RiEdit2Line /></button>
                                </div>
                                <p className='text-xs text-gray-400'>size: 10 mb, </p>
                                <p className='text-xs text-gray-400'>type: image/jpg</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App

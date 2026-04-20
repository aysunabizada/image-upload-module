import FileUploader from './component/FileUploader'
import ImageCard from './component/ImageCard'
import { MdOutlineFileUpload } from "react-icons/md";
import { LuArrowUpDown } from "react-icons/lu";
import UseImages from './hook/UseImages';

function MainApp() {
    const { images, uploadImages, deleteImage, renameImage } = UseImages()

    return (
        <main className='flex items-center justify-center px-3 py-6'>
            <div className='w-200 bg-white shadow rounded-lg p-4'>
                <div className="flex gap-2 items-center text-lg font-semibold">
                    <MdOutlineFileUpload className='text-xl' />
                    <h2>Appload and attach files</h2>
                </div>
                <p className='text-gray-400 text-xs italic'>Attachments will be appear down there...</p>
                <FileUploader uploadImages={uploadImages} />
                <section>
                    <h2 className='font-semibold my-1'>Uploaded Files</h2>
                    <div className="font-semibold mb-2 flex gap-4">
                        <button className='bg-gray-200 mt-2 py-1.5 px-4 rounded-lg cursor-pointer text-sm hover:bg-gray-300 transition-all duration-200'>Select All</button>
                        <button className='bg-red-500 mt-2 py-1.5 px-4 rounded-lg cursor-pointer text-sm hover:bg-red-600 text-white transition-all duration-200'>Delete All</button>
                        <label htmlFor="" className='flex items-center gap-1'><LuArrowUpDown /> Sort by:</label>
                        <select name="" id="select">
                            <option value="">Name</option>
                            <option value="">Descending</option>
                            <option value="">Ascending</option>
                        </select>
                    </div>
                    <div className="grid gap-3 lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2">
                        {images.map((item) => (
                            <ImageCard
                                key={item.id}
                                item={item}
                                deleteImage={deleteImage}
                                renameImage={renameImage}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default MainApp
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

function UseImages() {
    const [images, setImages] = useState([]);

    function uploadImages(files) {
        const newImages = Array.from(files).map(file => ({
            id: crypto.randomUUID(),
            file,
            name: file.name,
            type: file.type,
            size: file.size,
            preview: URL.createObjectURL(file)
        }))

        setImages(prev => [...prev, ...newImages]);
    }

    function deleteImage(id) {
        setImages(prev => prev.filter(img => img.id !== id));
        toast.success('Image deleted succesfully!')
    }

    function renameImage(id, newName) {
        setImages(prev =>
            prev.map(img =>
                img.id === id ? { ...img, name: newName } : img
            )
        )
    }

    useEffect(() => {
        return () => {
            images.forEach(img => URL.revokeObjectURL(img.preview));
        }
    }, [images])


    return (
        {
            images,
            uploadImages,
            deleteImage,
            renameImage
        }
    )
}

export default UseImages
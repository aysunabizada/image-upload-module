import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import MainApp from './MainApp';

function App() {
    return (
        <>
            <Toaster
                position="top-right"
                reverseOrder={false}
            />
            <MainApp />
        </>
    )
}

export default App

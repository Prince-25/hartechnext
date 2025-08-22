
"use client"

import React, { createContext, useState } from 'react'
// import Spinner from '../widgets/Spinner';

const AppContext = createContext();
export const AppContextProvider = ({ children }) => {
    const [loader, setLoader] = useState(false);
    return (
        <AppContext.Provider value={{ loader, setLoader }}>
            {/* <Spinner /> */}
            {children}
        </AppContext.Provider>
    )
}

export default AppContext;
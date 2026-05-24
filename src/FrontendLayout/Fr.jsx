import React, { children } from 'react'
import Header from './Header'
import Footer from './Footer'

function Fr({ children }) {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}

export default Fr
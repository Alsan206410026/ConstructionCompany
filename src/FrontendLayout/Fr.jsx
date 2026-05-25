import React, { children, useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretUp } from '@fortawesome/free-solid-svg-icons'

function Fr({ children }) {
    let [isScroll, setIsScroll] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 500)
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const scroll = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }
    return (
        <>
            <Header />
            {/* go to top */}
            {isScroll && (
                <div className='fixed bottom-4 right-4 bg-red-500 text-white p-2 rounded-full cursor-pointer  transition duration-300 z-50 hover:bg-red-600' onClick={scroll}>
                    <FontAwesomeIcon icon={faCaretUp} size="l lg:xl" />
                </div>
            )}
            {children}
            <Footer />
        </>
    )
}

export default Fr
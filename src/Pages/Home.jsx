import React from 'react'
import MainLayout from '../Templates/MainLayout'

const Home = () => {
    return (
        <MainLayout>
            <hr />
            <img src="/images/Welcome.jpg" alt="Images" style={{ width: '100%', height: '90vh', objectFit: 'cover' }}/>
        </MainLayout>
    )
}

export default Home
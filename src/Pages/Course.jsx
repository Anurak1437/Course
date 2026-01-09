import React from 'react'
import MainLayout from '../Templates/MainLayout'

const Course = (props) => {
    return (
        <MainLayout>
          <p><strong>{props.name} </strong></p>
          <p><strong>{props.description} </strong></p>
          <p><strong>{props.price} </strong></p>

        </MainLayout>
    )
}

export default Course
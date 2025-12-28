import React from 'react'
import image from "./assets/react.svg"

const Students = (props) => {
  return (
   <div>
      {props.my.map((student, index) => (
        <div key={index}>
          <img
          src={student.image}
          alt={student.name}
          />
          <video
          src={student.video}
          alt={student.video}
          />
          <p>Name: {student.name}</p>
          <p>Age: {student.age}</p>
          <p>Address: {student.address}</p>
          <img  src={image}/>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default Students
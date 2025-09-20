import React from 'react'

const Child = ({messgae , info , transport}) => {
  return (
    <div>
    <h1>{messgae}</h1>
    <br/>
    <h1>{info.name}</h1>
    <br/>
    <h1>{info.age}</h1>
    <br/>
    <h1>{info.contact}</h1>

    {transport.map((item)=>{
        return (
            <>
            <h1>{item}</h1>
            </>
        )
    })}
    </div>
  )
}

export default Child

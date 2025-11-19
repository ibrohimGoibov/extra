import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { getData } from '../../store/redusers/todoSlice';

const Redux = () => {
  const data = useSelector((store) => store.todos.data)
  const [text, setText] = useState('');
  
  useEffect(() => {
    getData()
  }, [])

  return (
    <div>
      {data.map((e) => {
        return (
          <div>
            <h1>{e.name}</h1>
            <h2>{e.age}</h2>
            <h3>{e.id}</h3>
            <h4>{e.status ? 'true' : 'false'}</h4>
          </div>
        )
      })}
    </div>
  )
}

export default Redux
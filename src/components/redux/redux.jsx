import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getData, deleteData, addData } from '../../store/redusers/todoSlice';
import { Link } from 'react-router-dom';

const Redux = () => {
  const data = useSelector((store) => store.todos.data)
  const [text, setText] = useState('');

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getData())
  }, [])

  return (
    <div>
      <input type="text" placeholder='name' value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => dispatch(addData())}>Add</button>
      {data.map((e) => {
        return (
          <div>
            <h1>{e.name}</h1>
            <h2>{e.age}</h2>
            <h3>{e.id}</h3>
            <h4>{e.status ? 'true' : 'false'}</h4>
            <button onClick={() => dispatch(deleteData(e.id))}>Delete</button>
            <Link to={`/${e.id}`}>About</Link>
          </div>
        )
      })}
    </div>
  )
}

export default Redux
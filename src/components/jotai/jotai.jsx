import { useAtom } from 'jotai'
import React, { useEffect } from 'react'
import { dataAtom, deleteAtom, getAtom } from '../../atom/atom'
import { Link } from 'react-router-dom'

const Jotai = () => {
  const [data] = useAtom(dataAtom)
  const [,getData] = useAtom(getAtom)
  const [,deleteTodo] = useAtom(deleteAtom)
  useEffect(() => {
    getData()
  }, [])
  return (
    <div>
      {data?.map((e) => {
        return (
          <div>
            <h1>{e.name}</h1>
            <h2>{e.age}</h2>
            <h2>{e.status ? 'true' : 'false'}</h2>
            <button onClick={() => deleteTodo(e.id)}>Delete</button>
            <Link to={`/${e.id}`}>About</Link>
          </div>
        )
      })}
    </div>
  )
}

export default Jotai
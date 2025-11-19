import { Tag } from 'antd'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
const AboutId = () => {
    const { id } = useParams()
    const [data, setData] = useState({})
    async function getUser() {
        try {
            let res = await fetch(`http://localhost:3000/data/${id}`)
            let data = await res.json()
            setData(data)            
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getUser()
    }, [id])
    
  return (
    <div>
        <h1>{data?.name}</h1>
        <h1>{data?.age}</h1>
        <Tag color={data?.status ? "green" : 'red'}>{data?.status ? "active" : "inactive"}</Tag>
    </div>
  )
}

export default AboutId
import React, { useEffect, useState } from 'react'
import { useBear } from '../../store1/store1'
import { Button, Modal } from 'antd';
import { Link } from 'react-router-dom';

const Zustand = () => {
  const {data, getTodo, deleteTodo, addTodo} = useBear();
  const [text, setText] = useState('');
   const [isModalOpen, setIsModalOpen] = useState(false);

   const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useEffect(() => {
    getTodo()
  }, [])
  return (
    <div>
      <input type="text" placeholder='name' value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => addTodo()}>Add</button>
      {data.map((e) => {
        return (
          <div>
            <h1>{e.name}</h1>
            <h1>{e.age}</h1>
            <h1>{e.status ? 'true' : 'false'}</h1>
            <h1>{e.id}</h1>
            <Button type="primary" onClick={showModal}>
        Edit
      </Button>
      <Link to={`/${e.id}`}>About</Link>
            <button onClick={() => deleteTodo(e.id)}>Delete</button>
          </div>
        )
      })}
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <h1>🖕</h1>
      </Modal>
    </div>
  )
}

export default Zustand
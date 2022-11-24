import React from 'react';
import Item from './item';

const Todo = (props) => {
  return (
    <div className='container'>

    {props.array.map((naya) => {
        return <Item naya={naya} del={props.del} key={naya.sno}/>
    })}
      
    </div>
  );
}

export default Todo;

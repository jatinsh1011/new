import React from 'react';

const Item = ({naya,del}) => {
  return (
    <div>
    <h1>{naya.title}</h1>
    <h1>{naya.desc}</h1>
    <button className="btn btn-danger" onClick={del}>Delete</button>
      
    </div>
  );
}

export default Item;

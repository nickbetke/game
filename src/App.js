import './App.css';
import React from 'react';
import { useState } from "react";
import Cell from './components/cell';
import Game from './components/gameProcessor';

function App() {
  
  let mat = [];
  const [load, setLoad] = useState(false);
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);

  const handleRows = (event) => {
    const value = event.target.value;
    setRows(value);
    setCols(value);
  };
  const handleCols = (event) => {
    const value = event.target.value;
    setCols(value);
  };

  function generateGrid(r, c) {
    let lst = [];
    for (let i = 0; i < r; i++) {
      let tmp = []
      for (let j = 0; j < c; j++) {
        tmp.push(<Cell clazz='cell' id={i + ':' + j}/>);
      }
      tmp.push(<br/>);
      lst.push(<div onDoubleClick={handleRightClick} onClick={handleClick} className='cont'> {tmp} </div>);
    }
    getMatrix(rows, cols);
    // setLive(lst);
    return lst
  }



  const getMatrix = (r, c) => {
        
    for (let i = 0; i < r; i++) {
      let tmp = []
      for (let j = 0; j < c; j++) {
        tmp.push(0);
      }
      mat.push(tmp);
    }
  };
  const handleClick = (event) =>  {
      const elementId = event.target.id;
      if (elementId.includes(':')) {
        event.target.style.backgroundColor = '#5cd65c'
        let ids = elementId.split(':');
        mat[ids[0]][ids[1]] = 1;
      }
  }
  const handleRightClick = (event) =>  {
    const elementId = event.target.id;
    if (elementId.includes(':')) {
      event.target.style.backgroundColor = '#333333'
      let ids = elementId.split(':');
      mat[ids[0]][ids[1]] = -1;
    }
}
  const fall = () => {
    setLoad(true);
  }
  return (
    <>
      <div className="App">
        <h1 className='head' id='head'>Game of Life</h1>
        <input type="text" style={{margin:'8px'}} placeholder='rows' onChange={handleRows}/>
        
        {/* <input type="text" placeholder='colums' onChange={handleCols}/> */}
        <button className='btn' onClick={fall}>Generate grid</button>
        
        {/* <button className='btn' onClick={()=>console.log(mat)}>Matrix</button> */}

        
        <div className='box'>
                  
        <Game mat={mat} setLoad = {setLoad} />
          {
            load && generateGrid(rows, cols)
          }

          
        </div>
      </div>
    </>
   
  );
}

export default App;

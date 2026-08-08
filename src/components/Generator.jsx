import Cell from './cell';
import React from 'react';

export default function Generate(props) {
    const {r} = props;
    const {c} = props;
    
    let grid = [];
    for (let i = 0; i < r; i++) {
      let tmp = []
      for (let j = 0; j < c; j++) {
        tmp.push(<Cell id={i + ':' + j}/>);
      }
      tmp.push(<br/>);
      grid.push(<div className='cont'> {tmp} </div>);
    }
    return grid
  }
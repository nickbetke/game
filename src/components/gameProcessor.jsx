import React, { useState } from 'react';
import Cell from './cell';

export default function Game(props) {
    
    const {mat} = props;
    const {setLoad} = props;
    const [liveMat, setLiveMat] = useState(false);
    async function handleGame(mat) {
        // console.log('inside handlegame');
        let vx = [[-1, 0],[1,0],[0,1],[0,-1]];
        let newMat = []
        let l = mat.length;
        for (let i = 0; i < l; i++) {
            let tmp = []
            for (let j = 0; j < l; j++) {
                tmp.push(mat[i][j]);
            }
            newMat.push(tmp);
        }
        // console.log('newmat',newMat);
        let flag = false;
        for (let i = 0; i < l; i++) {
            for (let j = 0; j < l; j++) {
                if (mat[i][j] == 1) {
                    for (let k = 0; k < 4; k++) {
                        let ti = i;
                        let tj = j;
                        let vi = vx[k][0];
                        let vj = vx[k][1];
                        ti += vi;
                        tj += vj;
                        if (ti < 0 || tj < 0 || ti >= l || tj >= l) {
                            continue;
                        }
                        if (newMat[ti][tj] == 0) {
                            newMat[ti][tj] = 1;
                            flag = true;
                        }
                    }
                    
                    
                }
            }
        }
        // if (flag) {
        //     console.log(newMat);
        // }
        return [newMat, flag]
    }

    function generateGrid(mat) {
        let lst = [];
        let r = mat.length;
        let c = r;
        setLoad(false);
        for (let i = 0; i < r; i++) {
          let tmp = []
          for (let j = 0; j < c; j++) {
            if (mat[i][j] == 0) {
                tmp.push(<Cell clazz='cell'/>);
            } else if (mat[i][j] == -1) {
                tmp.push(<Cell clazz='cellblock' />);
            } else {
                tmp.push(<Cell clazz='cellrotten' />);
            }
            
          }
          tmp.push(<br/>);
          lst.push(<div className='rescont'> {tmp} </div>);
        }
        return lst;
    }

    let f1 = true;
    
    async function simulate(mat) {
        
        setLiveMat(mat);
        let res = await handleGame(mat);            
        mat = res[0];
        f1 = res[1];
        // setLiveMat(mat);
        if (f1) {
            setTimeout(() => simulate(mat), 2500);
        }
        
    }

    return (
            <div >
                <button className='btn'  onClick={()=>{simulate(mat)}}>Simulate</button>
                {liveMat && generateGrid(liveMat)}
            </div>  
    )
}
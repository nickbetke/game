import React, { useState } from 'react';

export default function Process(mat) {
    const handleGame = (mat) => {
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
        if (flag) {
            console.log(newMat);
        }
        return [newMat, flag]
    }
    const [live, setLive] = useState(false);
    return (

        <>
        {/* <button onClick={()=> setLive(true)}></button> */}
        {/* render and re-render here using states */}
           
        </>
    )
}
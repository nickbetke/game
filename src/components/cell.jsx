
import React from 'react';

export default function Cell(props) {
    const {id} = props;
    const {clazz} = props;
    return (
        
            <div className={clazz} id={id}>
                
            </div>
        
    )
}
import React from 'react';
import './Title.css';


const Title = ({subTitle, title}) => {
    return (
        <div className="title">
            <p className="">{subTitle}</p>
            <h2 className="">{title}</h2>
        </div>
    )
}

export default Title;
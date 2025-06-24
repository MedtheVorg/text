import React from 'react'
import { Button } from 'antd'
import 'antd/lib/button/style/css'

const LoadMoreButton = ({onClick}) => {

    return (

        <Button type="link" onClick={onClick}>Voir plus</Button>

    );
}

export default LoadMoreButton
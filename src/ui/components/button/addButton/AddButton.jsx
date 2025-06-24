import React from 'react'
import { Icon } from 'antd'
import 'antd/lib/icon/style/css'

const AddButton = ({onClick}) => {

    return (

        <a><Icon onClick={onClick} type="plus-circle" theme="filled" style={{ color: '#1890ff', fontSize: '20px'}} /></a>
        
    );
}

export default AddButton
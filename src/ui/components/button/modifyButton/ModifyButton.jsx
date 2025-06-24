import React from 'react'
import { Icon } from 'antd'
import 'antd/lib/icon/style/css'

const ModifyButton = ({modify}) => {

    return (

        <a><Icon type="setting" theme="outlined" style={{ color: 'green' }} onClick={() => modify()} /></a>

    );
}

export default ModifyButton
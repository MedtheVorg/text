import React from 'react'
import { Icon } from 'antd'
import 'antd/lib/icon/style/css'

const PdfButton = ({pdf}) => {

    return (

        <a><Icon type="file-pdf" theme="outlined" style={{ color: 'red' }} onClick={() => pdf()} /></a>

    );
}

export default PdfButton
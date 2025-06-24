import React from 'react'
import { Popconfirm, Icon } from 'antd'
import 'antd/lib/popconfirm/style/css'
import 'antd/lib/icon/style/css'

const DeleteButton = ({deletion}) => {

    return (

        <Popconfirm title="Êtes-vous sûr de vouloir supprimer cet élement ?" okText="Oui" cancelText="Non" onConfirm={() => deletion()}>
            <a><Icon type="delete" theme="outlined" style={{ color: 'red' }} /></a>
        </Popconfirm>

    );
}

export default DeleteButton
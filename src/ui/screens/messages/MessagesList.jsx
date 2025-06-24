import React from 'react';
import { Table, Divider } from 'antd';

import './Messages'
import { DeleteButton, ModifyButton } from '../../components/button'
import moment from 'moment';

const momentDiffuseMapping = [
  "Aujourd'hui",
  "Demain",
  "Une fois par semaine",
  "Tous les jours"
]

export default ({ items, loading, onDelete, onModify }) => {

  const columns = [
    {
      title: '',
      dataIndex: 'picture_url',
      render: (picture) => <img style={{width: 50, height: 50, objectFit: 'cover'}} src={`${process.env.REACT_APP_BASE_API_URL}/${picture}`}/>,
    },
    {
      title: 'ID',
      dataIndex: 'id',
      sorter: (a, b) => a.id > b.id,
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Objet',
      dataIndex: 'subjet',
      sorter: (a, b) => a.subjet.localeCompare(b.subjet),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Activite',
      dataIndex: 'activite',
      sorter: (a, b) => a.activite.localeCompare(b.activite),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Quand',
      dataIndex: 'moment',
      sorter: (a, b) => a.moment.localeCompare(b.moment),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{momentDiffuseMapping[text]}</span>,
    },
    {
      title: 'Reccurence',
      dataIndex: 'reccurence',
      sorter: (a, b) => a.reccurence.localeCompare(b.reccurence),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Aidant',
      dataIndex: 'auxiliary',
      align: 'center',
      render: (auxiliary) => <span>{auxiliary ? `${auxiliary.firstname}  ${auxiliary.lastname}` : ""}</span>,
    },
    {
      title: 'Aidé',
      dataIndex: 'user',
      align: 'center',
      render: (user) => <span>{user ? `${user.firstname}  ${user.lastname}` : ""}</span>,
    },
    /*{
      title: 'Dernière consultation',
      dataIndex: 'last_consultation',
      sorter: (a, b) => moment(b.lastconsultation, 'DD/MM/YYY HH:mm:ss').isAfter(a.lastconsultation),
      defaultSortOrder: 'descend',
      align:'center',
      render: (text) => {
        return (
          <span>{text}</span>
        )
      },
    },
    <ModifyButton modify={() => onModify(item)} />
            <Divider type="vertical" />
            
    */
    {
      title: '',
      key: 'action',
      width: 100,
      render: (item) => {
        return (
          <span className="ButtonPatients">
            <DeleteButton deletion={() => onDelete(item)} />
          </span>)
      }
    },

  ];

  const onChange = (pagination, filters, sorter) => { }

  return (
    <div>
      <Table
        columns={columns}
        dataSource={items}
        onChange={onChange}
        loading={loading}
        pagination={{
          showSizeChanger: true,
        }} />
    </div>

  );
}
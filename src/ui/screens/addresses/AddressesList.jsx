import React from 'react';
import { Table, Divider } from 'antd';

import './Addresses.css'
import { DeleteButton, ModifyButton } from '../../components/button'
import moment from 'moment';

export default ({ items, loading, onDelete, onModify }) => {

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      sorter: (a, b) => a.id > b.id,
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Rue',
      dataIndex: 'address1',
      sorter: (a, b) => a.address1.localeCompare(b.address1),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Code postal',
      dataIndex: 'address2',
      sorter: (a, b) => a.address2.localeCompare(b.address2),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Ville',
      dataIndex: 'city',
      sorter: (a, b) => a.city.localeCompare(b.city),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: 'Pays',
      dataIndex: 'country',
      sorter: (a, b) => a.country.localeCompare(b.country),
      defaultSortOrder: 'descend',
      align: 'center',
      render: (text) => <span>{text}</span>,
    },
    {
      title: '',
      key: 'action',
      width: 100,
      render: (item) => {
        return (
          <span className="ButtonPatients">
            <ModifyButton modify={() => onModify(item)} />
            <Divider type="vertical" />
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
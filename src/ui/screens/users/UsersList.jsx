import React from "react";
import { Table, Divider } from "antd";

import "./UsersList.css";
import {
  DeleteButton,
  ModifyButton,
  ViewButton,
} from "../../components/button";
import UserStatus from "../../components/UserStatus";

import moment from "moment";

export default ({ items, loading, onDelete, onModify, onView }) => {
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: (a, b) => a.id > b.id,
      defaultSortOrder: "descend",
      align: "center",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Prénom",
      dataIndex: "firstname",
      sorter: (a, b) => a.firstname.localeCompare(b.firstname),
      defaultSortOrder: "descend",
      align: "center",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Nom",
      dataIndex: "lastname",
      sorter: (a, b) => a.name.localeCompare(b.name),
      defaultSortOrder: "descend",
      align: "center",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Email",
      dataIndex: "email",
      sorter: (a, b) => a.email.localeCompare(b.email),
      defaultSortOrder: "descend",
      align: "center",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Tel",
      dataIndex: "phone",
      sorter: (a, b) => a.phone.localeCompare(b.phone),
      defaultSortOrder: "descend",
      align: "center",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Code départemental",
      dataIndex: "postal_code",
      render: (text) => <span>{text}</span>,
    },

    {
      title: "Code parrainage",
      dataIndex: "invitation_code",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (text, item) => (
        <UserStatus status={text} createdAt={item.created_at} />
      ),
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
    },*/
    {
      title: "",
      key: "action",
      width: 100,
      fixed: "right",
      render: (item) => {
        return (
          <span className="ButtonPatients">
            <ViewButton onClick={() => onView(item)} />
            <Divider type="vertical" />
            <ModifyButton modify={() => onModify(item)} />
            <Divider type="vertical" />
            <DeleteButton deletion={() => onDelete(item)} />
          </span>
        );
      },
    },
  ];

  const onChange = (pagination, filters, sorter) => {};

  return (
    <div>
      <Table
        columns={columns}
        dataSource={items}
        onChange={onChange}
        loading={loading}
        pagination={{
          showSizeChanger: true,
        }}
        scroll={{ x: 1300 }}
      />
    </div>
  );
};

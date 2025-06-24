import React, { useState, useEffect } from "react";
import UsersList from "./UsersList";
import UserFilter from "./UserFilter";
import BasicLayout from "../../layouts/BasicLayout";
import { Card } from "../../components/card";

import { Button } from "antd";

export default ({
  list,
  loading,
  usersRequest,
  usersDeleteRequest,
  exportRequest,
  navigateTo,
}) => {
  const [filter, setFilter] = useState(null);

  useEffect(() => {
    usersRequest({ limit: 10, offset: 0 });
  }, []);

  const applyFilter = (list) => {
    const data = Object.values(list);
    const value = (filter && filter.value) || "";
    if (value == "") {
      return data;
    }

    let searching = value.toLowerCase();
    console.log(data);
    return data.filter((d) => {
      const name = d.lastname || "";
      const firstname = d.firstname || "";
      const email = d.email || "";
      const phone = d.phone || "";
      return (
        name.includes(searching) ||
        firstname.includes(searching) ||
        email.includes(searching) ||
        phone.includes(searching)
      );
    });
  };

  const onFilter = (filter) => {
    setFilter(filter);
  };
  const onResetFilter = () => {
    setFilter(null);
  };

  const onDelete = (user) => {
    console.log(user);
    usersDeleteRequest(user.id);
  };

  const onModify = (user) => {
    console.log(user);
    navigateTo(`/users/edit/${user.id}`, user);
  };

  const onCreate = () => {
    navigateTo("/users/add");
  };

  const extraLayout = (
    <Button style={{ marginLeft: "1.5%" }} type="primary" onClick={onCreate}>
      Ajouter un aidé
    </Button>
  );

  return (
    <BasicLayout
      title={"Liste des aidés"}
      current={"2"}
      bread={"Aidés:/users"}
      extra={[extraLayout]}
    >
      <Card>
        <UserFilter
          onFilter={onFilter}
          onReset={onResetFilter}
          onExport={exportRequest}
        />
        <UsersList
          loading={loading}
          items={applyFilter(list)}
          onDelete={onDelete}
          onModify={onModify}
          onView={(user) => {
            navigateTo(`/users/details/${user.id}`, user);
          }}
        />
      </Card>
    </BasicLayout>
  );
};

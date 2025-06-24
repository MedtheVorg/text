import React, { useState, useEffect } from "react";
import AuxiliariesList from "./AuxiliariesList";
import AuxiliaryFilter from "./AuxiliaryFilter";
import BasicLayout from "../../layouts/BasicLayout";
import { Card } from "../../components/card";

import { Button, Steps } from "antd";

const { Step } = Steps;

export default ({
  list,
  loading,
  auxiliariesRequest,
  auxiliariesDeleteRequest,
  navigateTo,
  exportRequest,
}) => {
  const [filter, setFilter] = useState(null);

  useEffect(() => {
    auxiliariesRequest({ limit: 10, offset: 0 });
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

  const onDelete = (aux) => {
    auxiliariesDeleteRequest(aux.id);
    console.log(aux);
  };

  const onModify = (aux) => {
    console.log(aux);
    navigateTo(`/auxiliaries/${aux.id}`, aux);
  };

  const onAdd = () => {
    navigateTo(`/auxiliaries/add`);
  };

  const extraLayout = (
    <Button onClick={onAdd} style={{ marginLeft: "1.5%" }} type="primary">
      Ajouter un aidant
    </Button>
  );

  return (
    <BasicLayout
      title={"Liste des aidant"}
      current={"3"}
      bread={"Aidants:/auxiliaries"}
      extra={[extraLayout]}
    >
      <Card>
        <AuxiliaryFilter
          onFilter={onFilter}
          onReset={onResetFilter}
          onExport={exportRequest}
        />
        <AuxiliariesList
          loading={loading}
          items={applyFilter(list)}
          onDelete={onDelete}
          onModify={onModify}
        />
      </Card>
    </BasicLayout>
  );
};

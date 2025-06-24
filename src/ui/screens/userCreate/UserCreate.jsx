import React, { useState } from "react";
import { Dropdown, Button, Menu } from "antd";
import { DownOutlined } from "@ant-design/icons";

import BasicLayout from "../../layouts/BasicLayout";
import UserForm from "../../components/userForm";
import { Card } from "../../components/card";
import PasswordReset from "../../components/passwordReset";
import { getUserDisplayName } from "../../../utils/user";
//import './userCreate.css'

const UserCreate = ({ form, createUser, modifyUser, location, navigateTo }) => {
  const [openPasswordReset, setOpenPasswordReset] = useState(false);
  const onValidate = (value) => {
    if (form.id == null) {
      console.log("CREATE");
      createUser(value);
    } else {
      console.log("MODIF");
      value.id = form.id;
      modifyUser(value);
    }
  };
  const menu = (
    <Menu
      onClick={({ key }) => {
        if (key === "passwordReset") {
          setOpenPasswordReset(true);
        }
        if (key === "viewDetails") {
          navigateTo(`/users/details/${form.id}`, form);
        }
      }}
    >
      <Menu.Item key="viewDetails">Voir les informations</Menu.Item>
      <Menu.Item key="passwordReset">Réinitialiser le mot de passe</Menu.Item>
    </Menu>
  );

  const isEditMode = !!form.id;

  const title = isEditMode
    ? `Modifier les informations de ${getUserDisplayName(form)}`
    : "Ajouter un aidé";
  return (
    <BasicLayout
      title={title}
      current={"2"}
      bread={`Users:/users;${title}:${location.pathname}`}
    >
      <Card bodyStyle={{ display: "flex", flexDirection: "row" }}>
        <UserForm
          onValidate={onValidate}
          values={form}
          onError={(err) => console.log(err)}
        />
        {isEditMode && (
          <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
            <Dropdown overlay={menu}>
              <Button>
                Actions <DownOutlined />
              </Button>
            </Dropdown>
          </div>
        )}
      </Card>
      {isEditMode && (
        <PasswordReset
          open={openPasswordReset}
          onClose={() => setOpenPasswordReset(false)}
          user={form}
        />
      )}
    </BasicLayout>
  );
};

export default UserCreate;

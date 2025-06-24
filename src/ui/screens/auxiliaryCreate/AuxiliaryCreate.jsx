import React, { useState } from "react";
import { Dropdown, Button, Menu } from "antd";
import { DownOutlined } from "@ant-design/icons";
import BasicLayout from "../../layouts/BasicLayout";
import { Card } from "../../components/card";
import AuxiliaryForm from "../../components/auxiliaryForm";
import { useEffect } from "react";
import PasswordReset from "../../components/passwordReset";

export default ({
  auxiliariesCreateRequest,
  auxiliariesModifyRequest,
  form,
  list,
  usersRequest,
}) => {
  const [openPasswordReset, setOpenPasswordReset] = useState(false);

  const onValidate = async (value) => {
    if (form.id == null) {
      console.log("CREATE");
      await auxiliariesCreateRequest(value);
    } else {
      console.log("MODIF");
      console.log(value);
      value.id = form.id;
      await auxiliariesModifyRequest(value, form);
    }
  };

  useEffect(() => {
    usersRequest({ limit: 100, offset: 0 });
  }, []);

  const menu = (
    <Menu
      onClick={({ key }) => {
        if (key === "passwordReset") {
          setOpenPasswordReset(true);
        }
      }}
    >
      <Menu.Item key="passwordReset">Réinitialiser le mot de passe</Menu.Item>
    </Menu>
  );

  return (
    <BasicLayout
      title={"Nouvel aidant"}
      current={"3"}
      bread={"Aidant:/auxiliaries;Create:/auxiliaries/add"}
    >
      <Card bodyStyle={{ display: "flex", flexDirection: "row" }}>
        <AuxiliaryForm
          onValidate={onValidate}
          helped_user_id={Object.values(list)}
          values={form}
          onError={(err) => console.log(err)}
        />
        <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
          <Dropdown overlay={menu}>
            <Button>
              Actions <DownOutlined />
            </Button>
          </Dropdown>
        </div>
      </Card>
      <PasswordReset
        open={openPasswordReset}
        onClose={() => setOpenPasswordReset(false)}
        user={form}
      />
    </BasicLayout>
  );
};

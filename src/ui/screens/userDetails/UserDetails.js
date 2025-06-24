import React from "react";
import { Dropdown, Button, Menu, Typography } from "antd";
import { DownOutlined } from "@ant-design/icons";
import BasicLayout from "../../layouts/BasicLayout";
import { getUserDisplayName } from "../../../utils/user";
import UserActivitiesCalendar from "./UserActivitiesCalendar";
import { Card } from "../../components/card";

const UserDetails = ({ location, navigateTo }) => {
  const user = location.state.data;
  const title = `Informations de ${getUserDisplayName(user)}`;
  const menu = (
    <Menu
      onClick={({ key }) => {
        if (key === "edit") {
          navigateTo(`/users/edit/${user.id}`, user);
        }
      }}
    >
      <Menu.Item key="edit">Modifier les informations</Menu.Item>
    </Menu>
  );

  return (
    <BasicLayout
      title={title}
      current={"2"}
      bread={`Users:/users;${title}:${location.pathname}`}
    >
      <Card>
        <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
          <Dropdown overlay={menu}>
            <Button>
              Actions <DownOutlined />
            </Button>
          </Dropdown>
        </div>
        <Typography.Title level={2}>Activités</Typography.Title>
        <Typography.Text>
          Nombre d'interactions de l'aidé avec l'application AMI Aidé par jour
        </Typography.Text>
        <UserActivitiesCalendar user={user} />
      </Card>
    </BasicLayout>
  );
};

export default UserDetails;

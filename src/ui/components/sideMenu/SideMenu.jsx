import React from 'react';
import { Layout, Menu, Icon } from 'antd';
import './sideMenu.css'
import { PERM_TYPE } from '../../../utils'
const { Header, Content, Footer, Sider } = Layout;
const { SubMenu } = Menu;

class SideMenu extends React.Component {

  routes = [
    {key: "1", title: "Accueil", icon: "home", path: "/", permissions: PERM_TYPE.AUX},
    {key: "2", title: "Aidé", icon: "user", path: "/users", permissions: PERM_TYPE.AUX},
    {key: "3", title: "Aidant", icon: "medicine-box", path: "/auxiliaries", permissions: PERM_TYPE.AUX},
    {key: "5", title: "Messages" , icon: "message", path: "/messages", permissions: PERM_TYPE.AUX}
  ]

  onClick = ({ key }) => {
    const route = this.routes.find( r => r.sub ? r.sub.find( s => s.key == key)  : r.key == key)
    if (route.sub) {
      let subRoute = route.sub.find( s => s.key == key)
      this.props.navigateTo(subRoute.path)
    } else {
      this.props.navigateTo(route.path)
    }
  };

  render() {
    const { user } = this.props
    const permission = user && user.permission && user.permission.name || ""
    console.log(user)
    return (
      <div id={'home'} className={'screen-wrapper'}>
        <Layout style={{ minHeight: '100vh' }}>
          <Sider collapsed={this.props.inlineCollapsed}>
            <div className="logo" style={{ textAlign: 'center', color: 'white' }}>
            </div>
            <Menu theme="dark" defaultSelectedKeys={[this.props.current]} mode="inline" onClick={this.onClick}>
              {this.routes
              .filter( (r) => r.permissions.indexOf(permission) != -1)
              .map((r) => 
                r.sub ? 
                <SubMenu key={r.key}
                title={  <span>
                  <Icon type={r.icon}/>
                  <span>{r.title}</span>
                  </span>}> 
                  {r.sub.map((s) => 
                    <Menu.Item key={s.key}>
                      <Icon type={s.icon}/> 
                      <span>{s.title}</span>
                    </Menu.Item>
                  
                )} </SubMenu>:
                <Menu.Item key={r.key}>
                  <Icon type={r.icon} />
                  <span>{r.title}</span>
                </Menu.Item>
              )}
            </Menu>
          </Sider>
          <Layout>
            {this.props.children}
          </Layout>
        </Layout>
      </div>
    );
  }
}

export default SideMenu;
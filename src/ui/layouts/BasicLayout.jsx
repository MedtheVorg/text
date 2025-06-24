import React from 'react';
import { Layout, Menu, Breadcrumb, Icon, Typography, Card } from 'antd';
import { PageHeader, Tag, Tabs, Button, Statistic, Row, Col } from 'antd';
import SideMenu from '../components/sideMenu'

const { Header, Content, Footer, Sider } = Layout;
const { SubMenu } = Menu;
const { Title } = Typography;

const { TabPane } = Tabs;

const Description = ({ term, children, span = 12 }) => (
  <Col span={span}>
    <div className="description">
      <div className="term">{term}</div>
      <div className="detail">{children}</div>
    </div>
  </Col>
);

const content = (
  <Row>
    <Description term="Created">Lili Qu</Description>
    <Description term="Association">
      <a>421421</a>
    </Description>
    <Description term="Creation Time">2017-01-10</Description>
    <Description term="Effective Time">2017-10-10</Description>
    <Description term="Remarks" span={24}>
      Gonghu Road, Xihu District, Hangzhou, Zhejiang, China
    </Description>
  </Row>
);

const extraContent = (
  <Row>
    <Col span={12}>
      <Statistic title="Status" value="Pending" />
    </Col>
    <Col span={12}>
      <Statistic title="Price" prefix="$" value={568.08} />
    </Col>
  </Row>
);

class BasicLayout extends React.Component {

  state = {
    collapsed: false,
  };

  toggleCollapsed = () => {
    console.log("toggleCollasped")
    this.setState({
      collapsed: !this.state.collapsed,
    });
  };

  render() {
    const bread = this.props.bread || ""

    return (
      <SideMenu current={this.props.current} inlineCollapsed={this.state.collapsed}>
        <Header style={{ background: '#fff', padding: 0, zIndex: 2, boxShadow: "0 1px 4px rgba(0, 21, 41, 0.08)" }}>
          <Icon
            onClick={this.toggleCollapsed}
            style={{marginLeft: 16, fontSize: '24px'}}
            type={this.state.collapsed ? 'menu-unfold' : 'menu-fold'} />
        </Header>
        <div style={{ background: '#fff', padding: 0 }}>
          <Breadcrumb style={{ 'margin': '16px 16px' }}>
            <Breadcrumb.Item><a href="/"><Icon type="home" /></a></Breadcrumb.Item>
            {bread.split(';').map((b, index) => (<Breadcrumb.Item key={index}><a href={b.split(':')[1]}>{b.split(':')[0]}</a></Breadcrumb.Item>))}
          </Breadcrumb>
        </div>
        <PageHeader
          title={this.props.title}
          subTitle={this.props.subtitle}
          tags={this.props.tags}
          extra={this.props.extra}
          footer={this.props.footer}>

          <div className="wrap">
            <div className="content">{this.props.content}</div>
            <div className="extraContent">{this.props.extraContent}</div>
          </div>
        </PageHeader>
        <Content style={{ margin: '16px 16px' }}>
          <div>
            {this.props.children}
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}></Footer>
      </SideMenu>
    );
  }
}

export default BasicLayout;
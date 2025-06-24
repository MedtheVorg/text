import React from 'react';
import { Input, Button, Icon, Form, Checkbox } from 'antd';
//import LoginForm from './login';
import 'antd/lib/button/style/css';
import 'antd/lib/input/style/css';
import 'antd/lib/icon/style/css';
import 'antd/lib/form/style/css';
import 'antd/lib/checkbox/style/css';
import './style.css';

export default class Authentication extends React.Component {
  
// current state of login
state = {
  fields: {
    username: {
      value: '',
    },
    password: {
      value: '',
    }
  },
};


// form path and state
handleSubmit = (username, password) => {
  this.props.loginRequest(username, password)
}

handleFormChange = changedFields => {
  this.setState(({ fields }) => ({
    fields: { ...fields, ...changedFields },
  }));
};

render() {

/**
LoginForm. Formulaire de connexion
*/

const LoginForm = Form.create({
  name: 'global_state',
  onFieldsChange(props, changedFields) {
    //props.onChange(changedFields);
  },
  mapPropsToFields(props) {
    return {
      test: props.submit,
      username: Form.createFormField({
        ...props.username,
        value: props.username.value,
      }),
      password: Form.createFormField({
        ...props.password,
        value: props.password.value,
      }),
    };
  },
})(props => {
  const { getFieldDecorator } = props.form;
  const handleSubmit = e => {
    e.preventDefault();
    props.form.validateFields((err, values) => {
      if (!err) {
        const { username, password} = values;
        this.handleSubmit(username, password);
      }
    });

  };

    // form
    return (
        <section id="allForm">
            <Form onSubmit={handleSubmit} className="login-form">
                <h1>A.M.I</h1>
                <Form.Item>
                {getFieldDecorator('username', {
                    rules: [{ required: true, message: 'Please input your username!' }],
                })(
                    <Input
                    prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />}
                    placeholder="Username"
                    />)}
                </Form.Item>
                <Form.Item>
                {getFieldDecorator('password', {
                    rules: [{ required: true, message: 'Please input your Password!' }],
                })(
                    <Input
                    prefix={<Icon type="lock" style={{ color: 'rgba(0,0,0,.25)' }} />}
                    type="password"
                    placeholder="Password"
                    />,
                )}
                </Form.Item>
                <Form.Item>
                <Button type="primary" htmlType="submit" className="login-form-button">
                    Log in
                </Button>
                </Form.Item>
            </Form>
        </section>
  );
});

  const fields = this.state.fields;
  console.log(fields)
  return (
  <div
    id={'authentication'}
    className={'screen-wrapper'}
  >
        <LoginForm  {... fields} />
  </div>
  )
}
}

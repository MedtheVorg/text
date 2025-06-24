import React, { useState } from 'react'
import { Form, Icon, Input, Button, Checkbox, InputNumber } from 'antd';
import { CountrySelect } from '../countrySelect';

export default ({ form, values, onValidate }) => {

  const { getFieldDecorator, getFieldError, isFieldTouched } = form

  const address1Error = isFieldTouched('address1') && getFieldError('address1')
  const address2Error = isFieldTouched('address2') && getFieldError('address2')
  const cityError = isFieldTouched('city') && getFieldError('city')
  const countryError = isFieldTouched('country') && getFieldError('country')

  var country = values && values.country || ""
  const getCountry = () => { return country }
  const setCountry = (value) => { country = value }

  const handleSubmit = e => {
    e.preventDefault();
    form.validateFields((err, values) => {
      if (!err) {
        console.log('Received values of form: ', values);
        onValidate(values)
      }
    })
  }



  return (
    <Form onSubmit={handleSubmit} className="login-form">

      <Form.Item label="Adresse" validateStatus={address1Error ? 'error': ''} help={address1Error || ''}>
        {getFieldDecorator('address1', {
          rules: [{ required: true, message: 'Ce champs est obligatoire.' }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder="Entrer la rue"
          />,
        )}
      </Form.Item>

      <Form.Item label="Code postale" validateStatus={address2Error ? 'error': ''} help={address2Error || ''}>
        {getFieldDecorator('address2', {
          rules: [{ required: true, message: 'Ce champs est obligatoire.' }],
        })(
          <Input
            type={"number"}
            prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder="Entrer le code postale"
          />,
        )}
      </Form.Item>

      <Form.Item label="Ville" validateStatus={cityError ? 'error': ''} help={cityError || ''}>
        {getFieldDecorator('city', {
          rules: [{ required: true, message: 'Ce champs est obligatoire.' }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />}
            placeholder="Entrer la ville"
          />,
        )}
      </Form.Item>

      <Form.Item label="Pays" validateStatus={countryError ? 'error': ''} help={countryError || ''}>
        {getFieldDecorator('country', {
          valuePropName: 'country',
          getValueFromEvent: getCountry,
          rules: [{ required: true, message: 'Ce champs est obligatoire.' }],
        })(
          <CountrySelect value={country} onChange={setCountry} />)}
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" className="login-form-button">
          Valider
        </Button>
      </Form.Item>
    </Form>
  );
}
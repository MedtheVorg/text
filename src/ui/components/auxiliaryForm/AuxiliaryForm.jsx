import React, { useState } from "react";
import { Form, Icon, Input, Button, Select, Checkbox, InputNumber } from "antd";
import { LABEL_MAP } from "../UserStatus";

const AuxiliaryForm = ({ form, values, onValidate, helped_user_id }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    form.validateFields((err, values) => {
      if (!err) {
        console.log("Received values of form: ", values);
        onValidate(values);
      }
    });
  };

  const createMode = !values.id;
  const { getFieldDecorator, getFieldError } = form;
  const lastnameError = getFieldError("lastname");
  const firstnameError = getFieldError("firstname");
  const emailError = getFieldError("email");
  const phoneError = getFieldError("phone");
  const postalCodeError = getFieldError("postal_code");

  return (
    <Form onSubmit={handleSubmit} className="login-form">
      <Form.Item
        label="Prénom"
        validateStatus={firstnameError ? "error" : ""}
        help={firstnameError || ""}
      >
        {getFieldDecorator("firstname", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer le prénom"
          />
        )}
      </Form.Item>

      <Form.Item
        label="Nom"
        validateStatus={lastnameError ? "error" : ""}
        help={lastnameError || ""}
      >
        {getFieldDecorator("lastname", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer le nom"
          />
        )}
      </Form.Item>

      <Form.Item
        label="Email"
        validateStatus={emailError ? "error" : ""}
        help={emailError || ""}
      >
        {getFieldDecorator("email", {
          rules: [
            {
              type: "email",
              message: "L'email n'est pas valide",
            },
            {
              required: true,
              message: "Ce champs est obligatoire.",
            },
          ],
        })(
          <Input
            prefix={<Icon type="mail" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer l'email"
            autoComplete="off"
          />
        )}
      </Form.Item>

      {createMode && (
        <Form.Item
          label="Password"
          validateStatus={emailError ? "error" : ""}
          help={emailError || ""}
        >
          {getFieldDecorator("password", {
            rules: [
              {
                required: "password",
                message: "Ce champs est obligatoire.",
              },
            ],
          })(
            <Input
              prefix={<Icon type="lock" style={{ color: "rgba(0,0,0,.25)" }} />}
              placeholder="Entrer le mot de passe"
              type="password"
              autoComplete="off"
            />
          )}
        </Form.Item>
      )}

      <Form.Item style={{ width: "100%" }} label="Personne aidé">
        {getFieldDecorator("helped_user_id")(
          <Select
            style={{ width: "100%" }}
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Nom de la personne aidé"
            mode="multiple"
          >
            {helped_user_id.map((m) => (
              <Select.Option value={m.id}>
                {m.firstname} {m.lastname}
              </Select.Option>
            ))}
          </Select>
        )}
      </Form.Item>

      <Form.Item
        label="Téléphone"
        validateStatus={phoneError ? "error" : ""}
        help={phoneError || ""}
      >
        {getFieldDecorator("phone", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }],
        })(
          <Input
            type="number"
            prefix={<Icon type="phone" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer le numéro téléphone"
          />
        )}
      </Form.Item>
      <Form.Item
        label="Code départemental"
        validateStatus={postalCodeError ? "error" : ""}
        help={postalCodeError || ""}
      >
        {getFieldDecorator("postal_code", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }],
        })(<Input type="number" placeholder="Entrer le code départemental" />)}
      </Form.Item>

      <Form.Item label="Code parrainage">
        {getFieldDecorator("invitation_code", {
          rules: [{ required: false }],
        })(<Input type="string" placeholder="Entrer le code parrainage" />)}
      </Form.Item>
      {!createMode && (
        <Form.Item label="Statut du compte">
          {getFieldDecorator("status")(
            <Select>
              {Object.keys(LABEL_MAP).map((key) => (
                <Select.Option key={key} value={key}>
                  {LABEL_MAP[key]}
                </Select.Option>
              ))}
            </Select>
          )}
        </Form.Item>
      )}
      <Form.Item>
        <Button type="primary" htmlType="submit" className="login-form-button">
          Valider
        </Button>
      </Form.Item>
    </Form>
  );
};

export default AuxiliaryForm;

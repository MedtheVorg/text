import React, { useEffect } from "react";
import { Button, Input, Icon, Select, Form, InputNumber } from "antd";
import { LABEL_MAP } from "../UserStatus";
//import './UserForm.css'

function hasErrors(fieldsError) {
  return Object.keys(fieldsError).some((field) => fieldsError[field]);
}

const UserForm = ({ form, onValidate, onError, values }) => {
  useEffect(() => {
    form.validateFields();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    form.validateFields((err, values) => {
      if (!err) {
        onValidate(values);
      } else {
        onError(err);
      }
    });
  };

  const {
    getFieldDecorator,
    getFieldsError,
    getFieldError,
    isFieldTouched,
  } = form;

  const lastnameError = isFieldTouched("lastname") && getFieldError("lastname");
  const firstnameError =
    isFieldTouched("firstname") && getFieldError("firstname");
  const emailError = isFieldTouched("email") && getFieldError("email");
  const phoneError = isFieldTouched("phone") && getFieldError("phone");

  const postalCodeError = getFieldError("postal_code");
  const createMode = !values.id;
  return (
    <Form onSubmit={handleSubmit} className="login-form">
      <Form.Item
        label="Nom"
        validateStatus={lastnameError ? "error" : ""}
        help={lastnameError || ""}
      >
        {getFieldDecorator("lastname", {
          rules: [{ required: true, message: "Ce champs est obligatoire" }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer le nom"
          />
        )}
      </Form.Item>

      <Form.Item
        label="Prénom"
        validateStatus={firstnameError ? "error" : ""}
        help={firstnameError || ""}
      >
        {getFieldDecorator("firstname", {
          rules: [{ required: true, message: "Ce champs est obligatoire" }],
        })(
          <Input
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Entrer le prénom"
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
              message: "L'email n'est pas valide!",
            },
            {
              required: true,
              message: "Ce champs est obligatoire",
            },
          ],
        })(
          <Input
            prefix={<Icon type="mail" style={{ color: "rgba(0,0,0,.25)" }} />}
            type="email"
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

      <Form.Item
        label="Téléphone"
        validateStatus={phoneError ? "error" : ""}
        help={phoneError || ""}
      >
        {getFieldDecorator("phone", {
          rules: [{ required: true, message: "Ce champs est obligatoire" }],
        })(
          <InputNumber
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            style={{ width: "100%" }}
          />
        )}
      </Form.Item>

      <Form.Item label="Nom affectif">
        {getFieldDecorator("surname")(
          <Input placeholder={"Nom affiché dans l'application Aidee"} />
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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Button
          type="primary"
          htmlType="submit"
          disabled={hasErrors(getFieldsError())}
          style={{ width: 325 }}
        >
          Valider
        </Button>
      </div>
    </Form>
  );
};

export default UserForm;

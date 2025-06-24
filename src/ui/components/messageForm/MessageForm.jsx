import React, { useState } from "react";
import {
  Form,
  Icon,
  Input,
  Button,
  Checkbox,
  InputNumber,
  Select,
  DatePicker,
  TimePicker,
  Divider,
  Row,
  Col
} from "antd";
import { CountrySelect } from "../countrySelect";
import ImageUpload from "../imageUpload";

import moment from "moment";

const { MonthPicker, RangePicker } = DatePicker;
const { Option } = Select;
const InputGroup = Input.Group;

export default ({ form, values, onValidate, helped_user_id, auxiliaries }) => {
  const { getFieldDecorator } = form;

  var imgURL = (values && values.imgURL) || "";
  const getImgURL = () => {
    return imgURL;
  };
  const setImgURL = value => {
    imgURL = value;
  };

  const handleSubmit = e => {
    e.preventDefault();
    form.validateFields((err, values) => {
      if (!err) {
        console.log("Received values of form: ", values);
        console.log(values);
        values.helped_user_id = helped_user_id.find(
          u => u.id == values.helped_user_id
        );
        console.log(values);
        onValidate(values);
      }
    });
  };

  const subjectSelector = getFieldDecorator("subject", {
    initialValue: "0",
    rules: [{ required: true, message: "Ce champs est obligatoire." }]
  })(
    <Select>
      <Option value="0">Rappel de "A FAIRE"</Option>
      <Option value="1">Prise de Medicament</Option>
      <Option value="2">Rendez-vous</Option>
    </Select>
  );

  const reccurenceSelector = getFieldDecorator("reccurence", {
    initialValue: "0",
    rules: [{ required: true, message: "Ce champs est obligatoire." }]
  })(
    <Select>
      <Option value="0">Aujourd'hui</Option>
      <Option value="1">Demain</Option>
      <Option value="2">Une fois par semaine</Option>
      <Option value="3">Tous les jours</Option>
    </Select>
  );

  const rangeConfig = {
    rules: [{ type: "array", required: true, message: "Please select time!" }]
  };

  const formItemLayout = {
    labelCol: {
      xs: { span: 5 },
      sm: { span: 5 }
    },
    wrapperCol: {
      xs: { span: 16 },
      sm: { span: 16 }
    }
  };
  return (
    <Form style={{ width: "50%" }} onSubmit={handleSubmit}>
      <br />

      <Form.Item style={{ width: "100%" }} label="Personne aidant">
        {getFieldDecorator("auxiliary_id", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }]
        })(
          <Select
            style={{ width: "100%" }}
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Nom de la personne aidant"
          >
            {auxiliaries.map(m => (
              <Option value={m.id}>
                {m.firstname} {m.lastname}
              </Option>
            ))}
          </Select>
        )}
      </Form.Item>

      <Form.Item style={{ width: "100%" }} label="Personne aidé">
        {getFieldDecorator("helped_user_id", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }]
        })(
          <Select
            style={{ width: "100%" }}
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Nom de la personne aidé"
          >
            {helped_user_id.map(m => (
              <Option value={m.id}>
                {m.firstname} {m.lastname}
              </Option>
            ))}
          </Select>
        )}
      </Form.Item>

      <Form.Item label="Sujet">{subjectSelector}</Form.Item>

      <Form.Item label="Activité">
        {getFieldDecorator("activity", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }]
        })(
          <Input
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Préciser l'activité"
          />
        )}
      </Form.Item>

      <Form.Item label="De: ">
        {getFieldDecorator(
          "range_date",
          rangeConfig
        )(
          <RangePicker
            placeholder={["Date de début", "Date de fin"]}
            format="DD/MM/YYYY"
          />
        )}
      </Form.Item>

      <Form.Item label="Ce déclenche: ">
        <Row gutter={8}>
          <Col span={12}>
            <Form.Item>
              {getFieldDecorator("moment_diffuse", {
                initialValue: "0",
                rules: [
                  { required: true, message: "Ce champs est obligatoire." }
                ]
              })(
                <Select>
                  <Option value="0">A partir de</Option>
                  <Option value="1">Après</Option>
                </Select>
              )}
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item>
              {getFieldDecorator("time_diffuse", {
                rules: [
                  {
                    type: "object",
                    required: true,
                    message: "Ce champs est obligatoire."
                  }
                ]
              })(<TimePicker placeholder="Heure" />)}
            </Form.Item>
          </Col>
        </Row>
      </Form.Item>
      <Form.Item label="Réccurrence">{reccurenceSelector}</Form.Item>

      <Form.Item label="Localisation">
        {getFieldDecorator("locate", {
          rules: [{ required: true, message: "Ce champs est obligatoire." }]
        })(
          <Input
            style={{ width: "100%" }}
            prefix={<Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="Où est-ce ?"
          />
        )}
      </Form.Item>

      <Form.Item>
        {getFieldDecorator("imgURL", {
          valuePropName: "imgURL",
          getValueFromEvent: getImgURL,
          rules: [{ required: false }]
        })(<ImageUpload value={imgURL} onChange={setImgURL} />)}
      </Form.Item>
    </Form>
  );
};

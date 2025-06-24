import { Form } from "antd";
import UserForm from "./UserForm";
import moment from "moment";

const mapPropsToFields = (props) => {
  console.log(props);
  return {
    email: Form.createFormField({
      value: props.values.email,
      ...props.values.email,
    }),
    firstname: Form.createFormField({
      value: props.values.firstname,
      ...props.values.firstname,
    }),
    lastname: Form.createFormField({
      value: props.values.lastname,
      ...props.values.lastname,
    }),
    phone: Form.createFormField({
      value: props.values.phone,
      ...props.values.phone,
    }),
    surname: Form.createFormField({
      value: props.values.surname,
      ...props.values.surname,
    }),
    status: Form.createFormField({
      value: props.values.status,
      ...props.values.status,
    }),
    invitation_code: Form.createFormField({
      value: props.values.invitation_code,
      ...props.values.invitation_code,
    }),
    postal_code: Form.createFormField({
      value: props.values.postal_code,
      ...props.values.postal_code,
    }),
  };
};

export default Form.create({ name: "user_form", mapPropsToFields })(UserForm);

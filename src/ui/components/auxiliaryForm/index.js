import { Form } from "antd";
import AuxiliaryForm from "./AuxiliaryForm";

const mapPropsToFields = (props) => {
  console.log("props:");
  console.log(props);
  return {
    helped_user_id: Form.createFormField({
      value:
        props.values.auxiliaries_helped_users &&
        props.values.auxiliaries_helped_users[0] &&
        props.values.auxiliaries_helped_users.map(
          (assignment) => assignment.helped_user_id
        ),
    }),
    firstname: Form.createFormField({
      ...props.values.firstname,
      value: props.values.firstname,
    }),
    lastname: Form.createFormField({
      ...props.values.name,
      value: props.values.lastname,
    }),
    email: Form.createFormField({
      ...props.values.email,
      value: props.values.email,
    }),
    phone: Form.createFormField({
      ...props.values.phone,
      value: props.values.phone,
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

export default Form.create({ name: "auxiliary_form", mapPropsToFields })(
  AuxiliaryForm
);

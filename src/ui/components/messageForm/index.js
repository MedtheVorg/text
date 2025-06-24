import { Form } from "antd";
import MessageForm from "./MessageForm";

const mapPropsToFields = props => {
  console.log("props:");
  console.log(props);
  return {
    auxiliary_id: Form.createFormField({
      ...props.values.auxiliary_id,
      value: props.values.auxiliary_id
    }),
    helped_user_id: Form.createFormField({
      ...props.values.helped_user_id,
      value: props.values.helped_user_id
    }),
    activity: Form.createFormField({
      ...props.values.activity,
      value: props.values.activity
    }),
    subject: Form.createFormField({
      ...props.values.subject,
      value: props.values.subject
    }),
    range_date: Form.createFormField({
      ...props.values.range_date,
      value: props.values.range_date
    }),
    locate: Form.createFormField({
      ...props.values.locate,
      value: props.values.locate
    }),
    time_diffuse: Form.createFormField({
      ...props.values.time_diffuse,
      value: props.values.time_diffuse
    }),
    reccurence: Form.createFormField({
      ...props.values.reccurence,
      value: props.values.reccurence
    }),
    moment_diffuse: Form.createFormField({
      ...props.values.moment_diffuse,
      value: props.values.moment_diffuse
    }),
    imgURL: Form.createFormField({
      ...props.values.imgURL,
      value: props.values.imgURL
    })
  };
};
/*
imgURL: undefined
*/
export default Form.create({ name: "message_form", mapPropsToFields })(
  MessageForm
);

import { Form } from 'antd';
import AddressForm from './AddressForm';

const mapPropsToFields = (props) => {
  console.log("props:")
  console.log(props)
  return {
    address1: Form.createFormField({
      ...props.values.address1,
      value: props.values.address1,
    }),
    address2: Form.createFormField({
      ...props.values.address2,
      value: props.values.address2,
    }),
    city: Form.createFormField({
      ...props.values.city,
      value: props.values.city,
    }),
    country: Form.createFormField({
      ...props.values.country,
      value: props.values.country,
    }),
  };
}

export default Form.create({ name: 'address_form', mapPropsToFields })(AddressForm);
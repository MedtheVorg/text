import { Form } from 'antd';
import VideoForm from './VideoForm';

const mapPropsToFields = (props) => {
  console.log("props:")
  console.log(props)
  return {
    country: Form.createFormField({
      ...props.values.country,
      value: props.values.country,
    }),
  };
}

export default Form.create({ name: 'video_form' })(VideoForm);
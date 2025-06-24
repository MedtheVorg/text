import UserDetails from "./UserDetails";
import { connect } from "react-redux";
import { push } from "connected-react-router";

export default connect(null, (dispatch) => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
}))(UserDetails);

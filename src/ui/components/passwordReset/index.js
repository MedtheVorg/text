import PasswordReset from "./PasswordReset";
import { connect } from "react-redux";
import { UserActions } from "../../../redux/user";

export default connect(null, (dispatch) => ({
  resetPasswordRequest: (...args) =>
    dispatch(UserActions.resetPasswordRequest(...args)),
}))(PasswordReset);

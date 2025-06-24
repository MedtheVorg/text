import { connect } from "react-redux";
import { getTranslate } from "react-localize-redux";
import Users from "./Users";
import { push } from "connected-react-router";
import { UserActions } from "../../../redux/user";
import { SnackActions } from "../../../redux/snackBar";

const mapStateToProps = ({ locale, auth, user }) => ({
  strings: getTranslate(locale),
  list: user.list,
  loading: user.loading,
});

const mapDispatchToProps = (dispatch) => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  usersRequest: (filters) => dispatch(UserActions.usersRequest(filters)),
  usersDeleteRequest: (id) => dispatch(UserActions.usersDeleteRequest(id)),
  exportRequest: () => dispatch(UserActions.exportRequest()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Users);

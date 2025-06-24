import { connect } from "react-redux";
import { getTranslate } from "react-localize-redux";
import AuxiliaryCreate from "./AuxiliaryCreate";
import { push } from "connected-react-router";
import { AuxiliaryActions } from "../../../redux/auxiliaries";
import { UserActions } from "../../../redux/user";
import { SnackActions } from "../../../redux/snackBar";

const mapStateToProps = ({ locale, auxiliary, router, user }) => ({
  strings: getTranslate(locale),
  loading: auxiliary.loading,
  list: user.list || {},
  form:
    (router &&
      router.location &&
      router.location.state &&
      router.location.state.data) ||
    {}
});

const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  auxiliariesCreateRequest: auxiliaries =>
    dispatch(AuxiliaryActions.auxiliariesCreateRequest(auxiliaries)),
  auxiliariesModifyRequest: (...args) =>
    dispatch(AuxiliaryActions.auxiliariesModifyRequest(...args)),
  usersRequest: filters => dispatch(UserActions.usersRequest(filters))
});

export default connect(mapStateToProps, mapDispatchToProps)(AuxiliaryCreate);

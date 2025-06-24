import { connect } from "react-redux";
import { getTranslate } from "react-localize-redux";
import Auxiliaries from "./Auxiliaries";
import { push } from "connected-react-router";
import { AuxiliaryActions } from "../../../redux/auxiliaries";
import { SnackActions } from "../../../redux/snackBar";

const mapStateToProps = ({ locale, auth, auxiliary }) => ({
  strings: getTranslate(locale),
  list: auxiliary.list,
  loading: auxiliary.loading,
});

const mapDispatchToProps = (dispatch) => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  auxiliariesRequest: (filters) =>
    dispatch(AuxiliaryActions.auxiliariesRequest(filters)),
  auxiliariesDeleteRequest: (id) =>
    dispatch(AuxiliaryActions.auxiliariesDeleteRequest(id)),
  auxiliariesModifyRequest: (auxiliaries) =>
    dispatch(AuxiliaryActions.auxiliariesModifyRequest(auxiliaries)),

  exportRequest: () => dispatch(AuxiliaryActions.exportRequest()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Auxiliaries);

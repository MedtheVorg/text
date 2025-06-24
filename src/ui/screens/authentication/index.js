import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import Authentication from './Authentication';
import { push } from 'connected-react-router';
import { AuthActions } from '../../../redux/auth';
import { SnackActions } from '../../../redux/snackBar';

const mapStateToProps = ({locale}) => ({
  strings: getTranslate(locale)
 });
 
 const mapDispatchToProps = dispatch => ({
  loginRequest: (username, password) => dispatch(AuthActions.loginRequest(username, password)),
  fieldsMissing: () => dispatch(SnackActions.displayWarning('fields_missing'))
 });
 
export default connect(mapStateToProps, mapDispatchToProps)(Authentication);
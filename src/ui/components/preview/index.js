import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import Preview from './Preview';
import { push } from 'connected-react-router';
import { AddressActions } from '../../../redux/address';
import { SnackActions } from '../../../redux/snackBar';

const mapStateToProps = ({locale}) => ({
  strings: getTranslate(locale)
 });
 
 const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param }))
 });
 
export default connect(mapStateToProps, mapDispatchToProps)(Preview);
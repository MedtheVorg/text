import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import AddressCreate from './AddressCreate';
import { push } from 'connected-react-router';
import { AddressActions } from '../../../redux/address';
import { SnackActions } from '../../../redux/snackBar';

const mapStateToProps = ({locale, address, router}) => ({
  strings: getTranslate(locale),
  loading: address.loading,
  form: (router && router.location && router.location.state && router.location.state.data) || {},
 });
 
 const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  addressesCreateRequest: (addresses) => dispatch(AddressActions.addressesCreateRequest(addresses)),
  addressesModifyRequest: (address) => dispatch(AddressActions.addressesModifyRequest(address)),
 });
 
export default connect(mapStateToProps, mapDispatchToProps)(AddressCreate);
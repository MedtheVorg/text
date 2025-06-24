import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import Addresses from './Addresses';
import { push } from 'connected-react-router';
import { AddressActions } from '../../../redux/address';
import { SnackActions } from '../../../redux/snackBar';

const mapStateToProps = ({locale, auth, address}) => ({
  strings: getTranslate(locale),
  list: address.list,
  loading: address.loading
 });
 
 const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  addressesRequest: (filters) => dispatch(AddressActions.addressesRequest(filters)),
  addressesDeleteRequest: (id) => dispatch(AddressActions.addressesDeleteRequest(id)),
 });
 
export default connect(mapStateToProps, mapDispatchToProps)(Addresses);
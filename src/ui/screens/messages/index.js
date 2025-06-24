import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import Messages from './Messages';
import { push } from 'connected-react-router';
import { MessageActions } from '../../../redux/message';
import { SnackActions } from '../../../redux/snackBar';

const mapStateToProps = ({locale, auth, message}) => ({
  strings: getTranslate(locale),
  list: message.list,
  loading: message.loading
 });
 
 const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  messagesRequest: (filters) => dispatch(MessageActions.messagesRequest(filters)),
  messagesDeleteRequest: (id) => dispatch(MessageActions.messagesDeleteRequest(id))
 });
 
export default connect(mapStateToProps, mapDispatchToProps)(Messages);
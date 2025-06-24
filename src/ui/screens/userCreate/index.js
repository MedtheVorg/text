import { connect } from 'react-redux';
import { getTranslate } from 'react-localize-redux';
import UserCreate from './UserCreate';
import { push } from 'connected-react-router';
import { UserActions } from '../../../redux/user';

const mapStateToProps = ({ locale, auth, router }) => ({
  strings: getTranslate(locale),
  form: (router && router.location && router.location.state && router.location.state.data) || {}
});

const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  createUser: (user) => dispatch(UserActions.usersCreateRequest(user)),
  modifyUser: (user) => dispatch(UserActions.usersModifyRequest(user)),
});

export default connect(mapStateToProps, mapDispatchToProps)(UserCreate);
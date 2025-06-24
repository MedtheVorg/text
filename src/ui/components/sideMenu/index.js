import { connect } from 'react-redux';
import { push } from 'connected-react-router';
import { getTranslate } from 'react-localize-redux';
import SideMenu from './SideMenu';

const mapStateToProps = ({locale, auth}) => ({
  strings: getTranslate(locale),
  user: auth.user
});

const mapDispatchToProps = dispatch => ({
  navigateTo: path => dispatch(push(path))
});

export default connect(mapStateToProps, mapDispatchToProps)(SideMenu);

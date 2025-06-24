import { connect } from 'react-redux';
import { push } from 'connected-react-router';
import { getTranslate } from 'react-localize-redux';
import BasicLayout from './BasicLayout';

const mapStateToProps = ({locale}) => ({
  strings: getTranslate(locale)
});

const mapDispatchToProps = dispatch => ({
  navigateTo: path => dispatch(push(path))
});

export default connect(mapStateToProps, mapDispatchToProps)(BasicLayout);

import { connect } from 'react-redux';
import Home from './Home';
import { getTranslate } from 'react-localize-redux';

const mapStateToProps = ({auth, locale}) => ({
  jwt: auth.jwt || '',
  strings: getTranslate(locale)
});

export default connect(mapStateToProps)(Home);

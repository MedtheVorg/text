import { connect } from 'react-redux';
import { Loader } from './loader';

const mapStateToProps = state => ({
  displayed: state.loader.displayed,
});

const mapDispatchToProps = () => ({});

export default connect(mapStateToProps, mapDispatchToProps)(Loader);

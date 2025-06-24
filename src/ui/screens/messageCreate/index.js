import { connect } from "react-redux";
import { getTranslate } from "react-localize-redux";
import MessageCreate from "./MessageCreate";
import { push } from "connected-react-router";
import { MessageActions } from "../../../redux/message";
import { UserActions } from "../../../redux/user";
import { AuxiliaryActions } from "../../../redux/auxiliaries";

const mapStateToProps = ({ locale, message, router, user, auxiliary }) => ({
  strings: getTranslate(locale),
  loading: message.loading,
  createSuccess: message.createSuccess,
  modifySuccess: message.modifySuccess,
  list: user.list || {},
  auxiliaries: auxiliary.list || {}
});

const mapDispatchToProps = dispatch => ({
  navigateTo: (path, param) => dispatch(push(path, { data: param })),
  createRequest: data => dispatch(MessageActions.messageCreateRequest(data)),
  modifyRequest: data => dispatch(MessageActions.messagesModifyRequest(data)),
  usersRequest: filters => dispatch(UserActions.usersRequest(filters)),
  auxiliariesRequest: () => dispatch(AuxiliaryActions.auxiliariesRequest())
});

export default connect(mapStateToProps, mapDispatchToProps)(MessageCreate);

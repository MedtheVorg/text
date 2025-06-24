import {
  takeLatest,
  put,
  call,
  race,
  take,
  takeEvery,
  select
} from "redux-saga/effects";
import { MessagesService, UploadService } from "../../services";
import { LoaderActions } from "../loader";
import { SnackActions } from "../snackBar";
import { types, default as MessageAction } from "./actions";
import { push, goBack } from "react-router-redux";
import axios from "axios";
import moment from "moment";

function* sendFormData(formData) {
  const cancelSource = axios.CancelToken.source();
  const uploadCallBack = () => {};

  const { uploadCall = [null, null], cancelUpload = null } = yield race({
    uploadCall: call(
      UploadService.fileUpload,
      formData,
      uploadCallBack,
      cancelSource.token
    ),
    cancelUpload: take(({ type, fileId }) => console.log(`${type}: ${fileId}`))
  });

  if (uploadCall[0] != null) {
    return null;
  } else {
    console.log(uploadCall[1].data.path);
    return uploadCall[1].data;
  }
}

function* messagesRequest({ filters }) {
  console.log(filters);

  const [error, response] = yield call(MessagesService.messages, filters);
  console.log(error);
  console.log(response);
  if (!error && response)
    yield put(MessageAction.messagesSuccess(response.messages));
  else {
    yield put(MessageAction.messagesFailure());
  }
}

function* messageCreateRequest({ data }) {
  console.log(data);

  const {
    helped_user,
    auxiliary_id,
    helped_user_id,
    activity,
    subject,
    range_date,
    imgURL,
    locate,
    moment_diffuse,
    time_diffuse,
    reccurence
  } = data.message;

  const { user } = yield select(state => state.auth);
  console.log(user);
  let message = {
    auxiliary_id: auxiliary_id,
    helped_user_id: helped_user_id,
    activite: activity,
    subjet: subject,
    diffusion_start_date: range_date[0].format("YYYY-MM-DD"),
    diffusion_end_date: range_date[1].format("YYYY-MM-DD"),
    location: locate,
    moment: moment_diffuse,
    moment_time: time_diffuse.format("HH:mm"),
    picture_url: "",
    video_url: ""
  };

  /**
   * 1 - send Image
   * */
  const FormData = require("form-data");
  var formData = new FormData();
  formData.append("file", imgURL.originFileObj, imgURL.originFileObj.name);
  const result = yield call(sendFormData, formData);
  if (result == null) {
    yield put(LoaderActions.loaded());
    yield put(MessageAction.messageCreateFailure());
    yield put(SnackActions.displayError("messages_create_failure"));
    return null;
  }
  message.picture_url = result.path;

  /**
   * 2 - Send Video
   *  */
  const fileVideo = yield call(UploadService.fileFromObjectURL, data.video);

  console.log(fileVideo);
  var videoFormData = new FormData();
  var mime = require("mime-types");
  var contentType = fileVideo.headers["content-type"];
  videoFormData.append(
    "file",
    fileVideo.data,
    `testounet.${mime.extension(contentType)}`
  );
  const resultVideo = yield call(sendFormData, videoFormData);
  if (resultVideo == null) {
    yield put(LoaderActions.loaded());
    yield put(MessageAction.messageCreateFailure());
    yield put(SnackActions.displayError("messages_create_failure"));
    return null;
  }
  message.video_url = resultVideo.path;

  /**
   * 3 - Send Message
   *  */
  console.log(message);
  const [error, response] = yield call(MessagesService.createMessage, message);
  console.log(error);
  console.log(response);

  if (!error && response) {
    const messages = response.insert_messages.returning;
    yield put(MessageAction.messageCreateSuccess(messages));
    yield put(LoaderActions.loaded());
    //yield put(SnackActions.displayInfo("messages_create_success"))
  } else {
    yield put(LoaderActions.loaded());
    yield put(MessageAction.messageCreateFailure());
    yield put(SnackActions.displayError("messages_create_failure"));
  }
}

function* messagesModifyRequest({ message }) {
  yield put(LoaderActions.loading());
  const id = message.id;
  const [error, response] = yield call(
    MessagesService.modifyMessage,
    id,
    message
  );
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("message_modify_error"));
  } else {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayInfo("message_modify_success"));
  }
  console.log(error);
  console.log(response);
  yield put(MessageAction.messagesModifySuccess());
  yield put(LoaderActions.loaded());
}

function* messagesDeleteRequest({ id }) {
  const [error, response] = yield call(MessagesService.deleteMessage, id);
  if (error) {
    yield put(SnackActions.displayError("message_delete_error"));
  } else {
    yield put(SnackActions.displayInfo("message_delete_success"));
  }
  console.log(error);
  console.log(response);
  yield put(MessageAction.messagesDeleteSuccess(id));
  yield put(LoaderActions.loaded());
}

export default [
  takeLatest(types.MESSAGES_REQUEST, messagesRequest),
  takeLatest(types.MESSAGES_CREATE_REQUEST, messageCreateRequest),
  takeLatest(types.MESSAGES_DELETE_REQUEST, messagesDeleteRequest),
  takeLatest(types.MESSAGES_MODIFY_REQUEST, messagesModifyRequest)
];

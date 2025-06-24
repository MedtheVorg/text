import { takeLatest, put, call } from "redux-saga/effects";
import download from "downloadjs";
import { HelpedUsersService, UsersService } from "../../services";
import { LoaderActions } from "../loader";
import { SnackActions } from "../snackBar";
import { types, default as UserAction } from "./actions";
import { goBack } from "react-router-redux";
import { getCurrentTimestamp } from "../../utils/datetime";

function* usersRequest({ filters }) {
  console.log(filters);

  const [error, response] = yield call(HelpedUsersService.users, filters);
  console.log(error);
  console.log(response);
  if (!error && response)
    yield put(UserAction.usersSuccess(response.helped_users));
  else {
    yield put(UserAction.usersFailure());
  }
}

function* userCreateOnError() {
  yield put(LoaderActions.loaded());
  yield put(SnackActions.displayError("user_create_error"));
  return;
}

function* createUser(data) {
  const [error2, response2] = yield call(
    UsersService.createUser,
    data,
    "helped_user"
  );

  if (error2) {
    yield call(userCreateOnError);
    return [error2];
  }
  return [error2, response2];
}

function* usersCreateRequest({ filters }) {
  console.log(filters);
  yield put(LoaderActions.loading());

  const [userCreateError, userResponse] = yield call(createUser, {
    email: filters.email,
    password: filters.password,
    firstname: filters.firstname,
    lastname: filters.lastname,
  });
  console.log(userResponse);

  if (userCreateError) {
    yield call(userCreateOnError);
    return;
  }

  const [error, response] = yield call(HelpedUsersService.createUser, {
    ...filters,
    user_id: userResponse.data.id,
  });
  console.log(error);
  console.log(response);
  const users = response.insert_helped_users.returning;

  //TODO: add create user

  yield put(UserAction.usersCreateSuccess(users));
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("user_create_error"));
    return;
  } else {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayInfo("user_create_success"));
    yield put(goBack());
  }
}

function* usersDeleteRequest({ id }) {
  console.log("delete user");
  console.log(id);
  const [error, response] = yield call(HelpedUsersService.deleteUser, id);
  console.log(error);
  console.log(response);
  yield put(UserAction.usersDeleteSuccess(id));
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("user_delete_error"));
    return;
  } else {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayInfo("user_delete_success"));
  }
}

function* usersModifyRequest({ user }) {
  console.log("user");
  console.log(user);
  yield put(LoaderActions.loading());
  const id = user.id;
  const [error, response] = yield call(HelpedUsersService.modifyUser, {
    id,
    user,
  });

  console.log("response");
  console.log(error);
  console.log(response);
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("user_modify_error"));
    return;
  } else {
    const users = response.update_helped_users.returning;
    console.log(users);
    yield put(UserAction.usersModifySuccess(users));
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayInfo("user_modify_success"));
    yield put(goBack());
  }
}

function encodeUtf8(s) {
  return unescape(encodeURIComponent(s));
}
function* usersExportRequest() {
  yield put(LoaderActions.loading());
  const [error, response] = yield call(HelpedUsersService.export);
  yield put(LoaderActions.loaded());
  if (error) {
    yield put(
      SnackActions.displayError(
        "Une erreur est survenue lors de la demande d'export"
      )
    );
    return;
  }
  download(
    encodeUtf8(response.data),
    `Export_Aides_${getCurrentTimestamp()}.csv`,
    "text/plain; charset=utf-8"
  );
}

function* resetPasswordRequest({ userId, newPassword, onClose }) {
  yield put(LoaderActions.loading());
  const [error] = yield call(UsersService.resetPassword, userId, {
    newPassword,
  });
  yield put(LoaderActions.loaded());
  onClose();
  if (error) {
    yield put(
      SnackActions.displayError(
        "Une erreur est survenue lors de la demande de réinitilisation du mot de passe"
      )
    );
    return;
  }
  yield put(
    SnackActions.displayInfo(
      "Le mot de passe de l'utilisateur a été réinitialisé"
    )
  );
}

export default [
  takeLatest(types.USERS_REQUEST, usersRequest),
  takeLatest(types.USERS_CREATE_REQUEST, usersCreateRequest),
  takeLatest(types.USERS_DELETE_REQUEST, usersDeleteRequest),
  takeLatest(types.USERS_MODIFY_REQUEST, usersModifyRequest),
  takeLatest(types.USERS_EXPORT_REQUEST, usersExportRequest),
  takeLatest(types.USERS_RESET_PASSWORD_REQUEST, resetPasswordRequest),
];

import { takeLatest, put, call, all } from "redux-saga/effects";
import download from "downloadjs";

import {
  AuxiliariesService,
  AuxiliaryHelpedUserService,
  UsersService,
} from "../../services";
import { LoaderActions } from "../loader";
import { SnackActions } from "../snackBar";
import { types, default as AuxiliaryAction } from "./actions";
import { push, goBack } from "react-router-redux";
import { getCurrentTimestamp } from "../../utils/datetime";

function* auxiliaryCreateOnError() {
  yield put(LoaderActions.loaded());
  yield put(SnackActions.displayError("auxiliary_create_error"));
  yield put(AuxiliaryAction.auxiliariesCreateFailure());
  return;
}

function* createAssignment(data) {
  const [error2, response2] = yield call(
    AuxiliaryHelpedUserService.create,
    data
  );

  if (error2) {
    yield call(auxiliaryCreateOnError);
    return error2;
  }
}

function* deleteAssignment(id, data) {
  const [error2, response2] = yield call(AuxiliaryHelpedUserService.delete, id);

  if (error2) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("auxiliary_delete_error"));
    yield put(AuxiliaryAction.auxiliariesCreateFailure());
    return;
  }
}
function* createUser(data) {
  const [error2, response2] = yield call(
    UsersService.createUser,
    data,
    "auxiliary"
  );

  if (error2) {
    yield call(auxiliaryCreateOnError);
    return [error2];
  }
  return [error2, response2];
}

function* auxiliariesCreateRequest({ filters }) {
  console.log("beginning create");
  yield put(LoaderActions.loading());
  console.log(filters);
  const [userCreateError, userResponse] = yield call(createUser, {
    email: filters.email,
    password: filters.password,
    firstname: filters.firstname,
    lastname: filters.lastname,
  });
  console.log(userResponse);

  if (userCreateError) {
    yield call(auxiliaryCreateOnError);
    return;
  }

  const [error, response] = yield call(AuxiliariesService.createAuxiliary, {
    ...filters,
    user_id: userResponse.data.id,
  });
  console.log(error);
  console.log(response);

  //TODO: add create user

  if (error || userCreateError) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("auxiliary_create_error"));
    yield put(AuxiliaryAction.auxiliaryCreateFailure());
    return;
  }

  const auxiliaries = response.insert_auxiliaries.returning;
  yield put(AuxiliaryAction.auxiliariesCreateSuccess(auxiliaries));
  console.log(response);

  yield call(modifyAssignments, {
    newList: filters.helped_user_id,
    oldList: [],
    currentAuxiliary: auxiliaries[0],
  });
  yield put(LoaderActions.loaded());
  yield put(SnackActions.displayInfo("auxiliary_create_success"));
  yield put(goBack());
}

function* auxiliariesRequest({ filters }) {
  console.log(filters);

  const [error, response] = yield call(AuxiliariesService.auxiliaries, filters);
  console.log(error);
  console.log(response);
  if (!error && response)
    yield put(AuxiliaryAction.auxiliariesSuccess(response.auxiliaries));
  else {
    yield put(AuxiliaryAction.auxiliariesFailure());
  }
}

function* auxiliariesDeleteRequest({ id }) {
  console.log(`delete: ${id}`);
  const [error, response] = yield call(AuxiliariesService.deleteAuxiliary, id);
  console.log(error);
  console.log(response);
  yield put(AuxiliaryAction.auxiliariesDeleteSuccess(id));
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("auxiliary_delete_error"));
    yield put(AuxiliaryAction.auxiliariesDeleteFailure());
  } else {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayInfo("auxiliary_delete_success"));
  }
}

function* modifyAssignments({ newList, oldList, currentAuxiliary }) {
  console.log(newList);
  console.log(oldList);

  const toCreate = newList.filter(
    (userId) =>
      !oldList.find((assignment) => assignment.helped_user_id === userId)
  );
  const toDelete = oldList.filter(
    (assignment) =>
      !newList.find(
        (helpedUserId) => helpedUserId === assignment.helped_user_id
      )
  );
  console.log("toCreate", toCreate);
  console.log("toDelete", toDelete);
  yield all(
    toCreate.map((userId) => {
      return call(createAssignment, {
        helped_user_id: userId,
        auxiliary_id: currentAuxiliary.id,
      });
    })
  );

  yield all(
    toDelete.map((assignment) => {
      return call(deleteAssignment, assignment.id);
    })
  );
}

function* auxiliariesModifyRequest({ auxiliary, currentAuxiliary }) {
  console.log("SAGA");
  console.log(auxiliary);
  yield put(LoaderActions.loading());
  const id = auxiliary.id;
  const aux = auxiliary;
  const [error, response] = yield call(AuxiliariesService.modifyAuxiliary, {
    id,
    aux,
  });
  console.log(error);
  console.log(response);
  if (error) {
    yield put(LoaderActions.loaded());
    yield put(SnackActions.displayError("auxiliary_modify_error"));
    yield put(AuxiliaryAction.auxiliariesModifyFailure());
    return;
  }
  const auxiliaries = response.update_auxiliaries.returning;
  yield put(AuxiliaryAction.auxiliariesModifySuccess(auxiliaries));

  yield call(modifyAssignments, {
    newList: auxiliary.helped_user_id,
    oldList: currentAuxiliary.auxiliaries_helped_users,
    currentAuxiliary,
  });
  yield put(LoaderActions.loaded());
  yield put(SnackActions.displayInfo("auxiliary_modify_success"));
  yield put(goBack());
}

function encodeUtf8(s) {
  return unescape(encodeURIComponent(s));
}
function* auxiliariesExportRequest() {
  yield put(LoaderActions.loading());
  const [error, response] = yield call(AuxiliariesService.export);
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
    `Export_Aidants_${getCurrentTimestamp()}.csv`,
    "text/plain; charset=utf-8"
  );
}

export default [
  takeLatest(types.AUXILIARIES_REQUEST, auxiliariesRequest),
  takeLatest(types.AUXILIARIES_CREATE_REQUEST, auxiliariesCreateRequest),
  takeLatest(types.AUXILIARIES_DELETE_REQUEST, auxiliariesDeleteRequest),
  takeLatest(types.AUXILIARIES_MODIFY_REQUEST, auxiliariesModifyRequest),
  takeLatest(types.AUXILIARIES_EXPORT_REQUEST, auxiliariesExportRequest),
];

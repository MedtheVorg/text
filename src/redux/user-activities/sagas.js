import { takeLatest, call, put } from "redux-saga/effects";
import UserActivitiesActions, { types } from "./actions";
import { UserActivitiesService } from "../../services";

function* userActivitiesRequest({ userId, from, to }) {
  const [error, response] = yield call(UserActivitiesService.userActivities, {
    userId,
    from,
    to,
  });
  if (error) {
    yield put(UserActivitiesActions.userActivitiesRequestFailed());
    return;
  }

  yield put(UserActivitiesActions.userActivitiesRequestSuccess(response));
}

export default [
  takeLatest(types.USER_ACTIVITIES_REQUEST, userActivitiesRequest),
];

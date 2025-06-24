import { createReducer } from 'reduxsauce'
import { types } from './actions'

const initialState = {
  loading: false,
  errored: false,
  list: {},
}

const userActivitiesRequest = (state = initialState) => {
  return {
    ...state,
    loading: true,
    errored: false,
  }
}

const userActivitiesRequestFailed = (state = initialState) => {
  return {
    ...state,
    loading: false,
    errored: true,
  }
}

const userActivitiesRequestSuccess = (state = initialState, { data }) => {
  const dataObj =
    data &&
    data.reduce(
      (acc, cur) => ({
        ...acc,
        [cur.id]: cur,
      }),
      {}
    )
  return {
    ...state,
    loading: false,
    errored: false,
    list: {
      ...state.list,
      ...dataObj,
    },
  }
}

export default createReducer(initialState, {
  [types.USER_ACTIVITIES_REQUEST]: userActivitiesRequest,
  [types.USER_ACTIVITIES_REQUEST_FAILED]: userActivitiesRequestFailed,
  [types.USER_ACTIVITIES_REQUEST_SUCCESS]: userActivitiesRequestSuccess,
})

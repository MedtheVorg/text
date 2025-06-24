import { createAction } from '../../utils'

export const types = {
  USER_ACTIVITIES_REQUEST: 'USER_ACTIVITIES_REQUEST',
  USER_ACTIVITIES_REQUEST_SUCCESS: 'USER_ACTIVITIES_REQUEST_SUCCESS',
  USER_ACTIVITIES_REQUEST_FAILED: 'USER_ACTIVITIES_REQUEST_FAILED',
}

export default {
  userActivitiesRequest: ({ userId, from, to }) => {
    return createAction(types.USER_ACTIVITIES_REQUEST, { userId, from, to })
  },
  userActivitiesRequestFailed: () => {
    return createAction(types.USER_ACTIVITIES_REQUEST_FAILED)
  },
  userActivitiesRequestSuccess: activitiesList => {
    return createAction(types.USER_ACTIVITIES_REQUEST_SUCCESS, {
      data: activitiesList,
    })
  },
}

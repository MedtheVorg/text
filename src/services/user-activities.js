import { call } from "redux-saga/effects";
import { authenticatedQuery } from "./middleware";

const queries = {
  userActivities: ({ userId, from, to }) => `user_activities(
      where: {
        user_id: { _eq: ${userId} },
        created_at: {
          _gte: "${from}",
          _lte: "${to}"
        }
      }
    ) {
        id
        user_id
        created_at
        event_type
    }`,
};

/**
 * GRAPHQL MUTATION
 */

/**
 * SERVICES
 */
export default {
  userActivities: function* userActivities(...args) {
    const [error, response] = yield call(
      authenticatedQuery,
      queries.userActivities(...args)
    );
    if (error) {
      return [error, response];
    }
    return [error, response.user_activities];
  },
};

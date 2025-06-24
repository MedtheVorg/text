import { methods, loginFetchMock, fetch } from "../utils";
import {
  service,
  authenticatedService,
  authenticatedQuery,
  authenticatedMutation,
} from "./middleware";

const { POST } = methods;
const routes = {
  login: () => "api/login",
};

/**
 * GRAPHQL QUERIES
 */
const queries = {
  me: ({ userId }) => ` users(where: { id: { _eq: ${userId} }}) {
    id
    created_at
    updated_at
    email
    username
    auxiliaries {
      id
      phone
      lastname
      firstname
      email
    }
    helped_users {
      id
      phone
      lastname
      firstname
      email
    }
    permission {
      id
      name
      description
    }
  }`,
};

export default {
  login: ({ email, password }) =>
    service(POST, routes.login(), { email: email, password: password }),
  me: ({ userId }) => authenticatedQuery(queries.me({ userId })),
  //service(POST, routes.login, JSON.stringify({email, password}), {}, {
  //  'Content-Type': 'application/json', }),
};

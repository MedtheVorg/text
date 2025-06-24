import { methods, query, mutation } from "../utils";
import {
  service,
  authenticatedService,
  authenticatedQuery,
  authenticatedMutation,
} from "./middleware";

const { GET } = methods;
/**
 * REST ROUTES
 */
const routes = {
  export: () => "api/helped_users/export",
};

/**
 * GRAPHQL QUERIES
 */
const queries = {
  users: (limit, offset) => `helped_users {
    id
    firstname
    lastname
    email
    phone
    updated_at
    postal_code
    invitation_code
    created_at
    surname
    status
    user_id
  }`,
  count: () => ` helped_users_aggregate {
    aggregate {
      count
    }
  }`,
};

/**
 * GRAPHQL MUTATION
 */
const mutations = {
  createUser: (user) => `mutation {
    insert_helped_users(objects: {
      email: \"${user.email}\"
      firstname: \"${user.firstname}\" 
      lastname: \"${user.lastname}\"
      phone: \"${user.phone}\"
      user_id: \"${user.user_id}\"
      ${user.surname ? `surname: "${user.surname}"` : ""}
      postal_code: "${user.postal_code}"
      ${
        user.invitation_code ? `invitation_code: "${user.invitation_code}"` : ""
      }
    }) {
      returning {
        id
        firstname
        lastname
        email
        phone
        updated_at
        surname
        status
        postal_code
        invitation_code
      }
    }
  }`,
  modifyUser: (id, user) => `mutation {
    update_helped_users(where: {
      id: {
        _eq: \"${id}\"
      }}, 
      _set: {
        email: \"${user.email}\"
        firstname: \"${user.firstname}\" 
        lastname: \"${user.lastname}\"
        phone: \"${user.phone}\"
        status: \"${user.status}\"
        ${user.surname ? `surname: "${user.surname}"` : ""}
        postal_code: "${user.postal_code}"
        invitation_code: "${user.invitation_code}"
    }) {
      returning {
        id
        firstname
        lastname
        email
        phone
        updated_at
        surname
        status
      }
    }
  }`,
  deleteUser: (id) => `mutation {
    update_messages(where: {helped_user_id: {_eq: ${id}}}, _set: {helped_user_id: null}) {
      returning {
        id
      }
    }
    delete_auxiliaries_helped_users(
      where: {
        helped_user_id : { _eq: ${id} }
      }
    ) {
      returning { id }
    }
    delete_helped_users(where: {
      id: {
        _eq: ${id}
      }}) {
      returning {
        id
      }
    }
  }`,
};

/**
 * SERVICES
 */
export default {
  users: ({ limit, offset }) =>
    authenticatedQuery(queries.users(limit, offset)),
  createUser: (user) => authenticatedMutation(mutations.createUser(user)),
  modifyUser: ({ id, user }) =>
    authenticatedMutation(mutations.modifyUser(id, user)),
  deleteUser: (id) => authenticatedMutation(mutations.deleteUser(id)),
  export: () => authenticatedService(GET, routes.export()),
};

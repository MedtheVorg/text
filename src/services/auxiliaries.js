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
  export: () => "api/auxiliaries/export",
};

/**
 * GRAPHQL QUERIES
 */
const queries = {
  auxiliaries: (limit, offset) => `auxiliaries {
    id
    email
    firstname
    lastname
    phone
    status
    created_at
    postal_code
    invitation_code
    user_id
    auxiliaries_helped_users {
      id
      helped_user_id
      helped_user {
        lastname
        firstname
        id
      }
    }
  }`,
  count: () => ` auxiliaries_aggregate {
    aggregate {
      count
    }
  }`,
};

/**
 * GRAPHQL MUTATION
 */
const mutations = {
  createAuxiliary: (aux) => `mutation {
    insert_auxiliaries(objects: {
      email: \"${aux.email}\"
      firstname: \"${aux.firstname}\"
      lastname: \"${aux.lastname}\"
      phone: \"${aux.phone}\"
      user_id: \"${aux.user_id}\"
      postal_code: "${aux.postal_code}"
      ${aux.invitation_code ? `invitation_code: "${aux.invitation_code}"` : ""}
    }) {
      returning {
        id
        firstname
        lastname
        email
        phone
        status
        updated_at
        postal_code
        invitation_code
      }
    }
  }`,
  modifyAuxiliary: (id, aux) => `mutation {  
    update_auxiliaries(where: {
      id: {
        _eq: \"${id}\"
      }},
      _set: {
      email: \"${aux.email}\"
      firstname: \"${aux.firstname}\"
      lastname: \"${aux.lastname}\"
      phone: \"${aux.phone}\"
      status: "${aux.status}"
      postal_code: "${aux.postal_code}"
      invitation_code: "${aux.invitation_code}"
    }) {
    returning {
      id
      firstname
      lastname
      email
      phone
      status
      updated_at
    }}
  }`,
  deleteAuxiliary: (id) => `mutation {  
    update_messages(where: {auxiliary_id: {_eq: ${id}}}, _set: {auxiliary_id: null}) {
      returning {
        id
      }
    }
    delete_auxiliaries_helped_users(
      where: { 
        auxiliary_id : { _eq: ${id} }
      }
    ) {
      returning { id }
    }
    delete_auxiliaries(where: {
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
  auxiliaries: ({ limit, offset }) =>
    authenticatedQuery(queries.auxiliaries(limit, offset)),
  createAuxiliary: (aux) => {
    console.log(aux);
    return authenticatedMutation(mutations.createAuxiliary(aux));
  },
  modifyAuxiliary: ({ id, aux }) => {
    console.log(aux);
    return authenticatedMutation(mutations.modifyAuxiliary(id, aux));
  },
  deleteAuxiliary: (id) => {
    console.log(id);
    return authenticatedMutation(mutations.deleteAuxiliary(id));
  },
  export: () => authenticatedService(GET, routes.export()),
};

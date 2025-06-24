import { authenticatedMutation } from "./middleware";
/**
 * GRAPHQL MUTATION
 */
const mutations = {
  create: (aux) => `mutation {
    insert_auxiliaries_helped_users(objects: {
      helped_user_id: \"${aux.helped_user_id}\"
      auxiliary_id: \"${aux.auxiliary_id}\"
    }) {
      returning {
        id
      }
    }
  }`,
  modify: (id, data) => `mutation {
      update_auxiliaries_helped_users(where:{
        id: {
          _eq: ${id}
        }}, _set: {
          helped_user_id: ${data.helped_user_id}
        }) { returning { id } }  
    }`,
  delete: (id) => `mutation {
      delete_auxiliaries_helped_users(where: {
        id: {
          _eq: ${id}
        }
      }) {
        affected_rows
      }
    }`,
};

/**
 * SERVICES
 */
export default {
  create: (aux) => {
    console.log(aux);
    return authenticatedMutation(mutations.create(aux));
  },
  modify: (id, data) => {
    return authenticatedMutation(mutations.modify(id, data));
  },
  delete: (id) => {
    return authenticatedMutation(mutations.delete(id));
  },
};

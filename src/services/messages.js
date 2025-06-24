import { methods, query, mutation } from "../utils";
import {
  service,
  authenticatedService,
  authenticatedQuery,
  authenticatedMutation
} from "./middleware";

const { GET } = methods;
/**
 * REST ROUTES
 */
const routes = {};

/**
 * GRAPHQL QUERIES
 */
const queries = {
  messages: (limit, offset) => `messages {
    id
    subjet
    activite
    location
    moment
    moment_time
    reccurence
    updated_at
    created_at
    diffusion_start_date
    diffusion_end_date
    picture_url
    video_url
    auxiliary {
      id
      firstname
      lastname
    }
    helped_user {
      id
      firstname
      lastname
    }
  }`,
  count: () => ` messages_aggregate {
    aggregate {
      count
    }
  }`
};

/**
 * GRAPHQL MUTATION
 */
const mutations = {
  createMessage: message => `mutation {
    insert_messages(objects:{  
      auxiliary_id: ${message.auxiliary_id}
      helped_user_id: ${message.helped_user_id}
      activite: \"${message.activite}\"
      subjet: \"${message.subjet}\"
      diffusion_start_date: \"${message.diffusion_start_date}\"
      diffusion_end_date: \"${message.diffusion_end_date}\"
      location: \"${message.location}\"
      moment: \"${message.moment}\"
      moment_time: \"${message.moment_time}\"
      picture_url: \"${message.picture_url}\"
      video_url: \"${message.video_url}\"
    }) {
      returning { 
        id
    subjet
    activite
    location
    moment
    moment_time
    reccurence
    updated_at
    created_at
    diffusion_start_date
    diffusion_end_date
    picture_url
    video_url
    auxiliary {
      id
      firstname
      lastname
    }
    helped_user {
      id
      firstname
      lastname
    }
      }
    }
  }`,
  modifyMessage: (id, message) => `mutation {
    update_messages(where:{
      id: {
        _eq: \"${id}\"
      }},
      _set: {  
      auxiliary_id: ${message.auxiliary_id}
      helped_user_id: ${message.helped_user_id}
      activite: \"${message.activite}\"
      subjet: \"${message.subjet}\"
      diffusion_start_date: \"${message.diffusion_start_date}\"
      diffusion_end_date: \"${message.diffusion_end_date}\"
      location: \"${message.location}\"
      moment: \"${message.moment}\"
      moment_time: \"${message.moment_time}\"
      picture_url: \"${message.picture_url}\"
      video_url: \"${message.video_url}\"
    }) {
      returning { 
        id
    subjet
    activite
    location
    moment
    moment_time
    reccurence
    updated_at
    created_at
    diffusion_start_date
    diffusion_end_date
    picture_url
    video_url
    auxiliary {
      id
      firstname
      lastname
    }
    helped_user {
      id
      firstname
      lastname
    }
      }
    }
  }`,
  deleteMessage: id => `mutation {
      delete_messages(where: {
        id: {
          _eq: ${id}
        }}) {
      returning {
        id
      }
      }
  }`
};

/**
 * SERVICES
 */
export default {
  messages: ({ limit, offset }) =>
    authenticatedQuery(queries.messages(limit, offset)),
  createMessage: message => {
    console.log(message);
    return authenticatedMutation(mutations.createMessage(message));
  },
  modifyMessage: ({ id, message }) => {
    console.log(message);
    return authenticatedMutation(mutations.modifyMessage(id, message));
  },
  deleteMessage: id => {
    console.log(id);
    return authenticatedMutation(mutations.deleteMessage(id));
  }
};

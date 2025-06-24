import { createAction } from '../../utils';

// Types
export const types = {
  MESSAGES_CREATE_REQUEST: 'MESSAGES_CREATE_REQUEST',
  MESSAGES_CREATE_SUCCESS: 'MESSAGES_CREATE_SUCCESS',
  MESSAGES_CREATE_FAILURE: 'MESSAGES_CREATE_FAILURE',
  MESSAGES_REQUEST: 'MESSAGES_REQUEST',
  MESSAGES_FAILURE: 'MESSAGES_FAILURE',
  MESSAGES_SUCCESS: 'MESSAGES_SUCCESS',
  MESSAGES_DELETE_REQUEST: 'MESSAGES_DELETE_REQUEST',
  MESSAGES_DELETE_SUCCESS: 'MESSAGES_DELETE_SUCCESS',
  MESSAGES_DELETE_FAILURE: 'MESSAGES_DELETE_FAILURE',
  MESSAGES_MODIFY_REQUEST: 'MESSAGES_MODIFY_REQUEST',
  MESSAGES_MODIFY_SUCCESS: 'MESSAGES_MODIFY_SUCCESS',
  MESSAGES_MODIFY_FAILURE: 'MESSAGES_MODIFY_FAILURE',
};

// Actions
export default {
  
  /** REQUEST */
  messagesRequest: (filters = {}) =>
    createAction(types.MESSAGES_REQUEST, {filters}),

  messagesSuccess: (messages) =>
    createAction(types.MESSAGES_SUCCESS, {messages}),

  messagesFailure: () =>
    createAction(types.MESSAGES_FAILURE),

  /** CREATE */
  messageCreateRequest: (data = {}) =>
    createAction(types.MESSAGES_CREATE_REQUEST, {data}),

  messageCreateSuccess: (messages) =>
    createAction(types.MESSAGES_CREATE_SUCCESS,{messages}),

  messageCreateFailure: () =>
    createAction(types.MESSAGES_CREATE_FAILURE),

  /** MODIFY */
  messagesModifyRequest: (message = {}) =>
    createAction(types.MESSAGES_MODIFY_REQUEST, {message}),

  messagesModifySuccess: () =>
    createAction(types.MESSAGES_MODIFY_SUCCESS),

  messageModifyFailure: () =>
    createAction(types.MESSAGES_MODIFY_FAILURE),

  /** DELETE */
  messagesDeleteRequest: (id) => 
    createAction(types.MESSAGES_DELETE_REQUEST, {id}),

  messagesDeleteSuccess: (id) => 
    createAction(types.MESSAGES_DELETE_SUCCESS, {id}),

  messageDeleteFailure: () =>
    createAction(types.MESSAGES_DELETE_FAILURE),

};

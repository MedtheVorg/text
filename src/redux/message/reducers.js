import { createReducer } from 'reduxsauce';
import { types } from './actions';

const initialState = {
  list: {},
  loading: false,
  createSuccess: false,
  hasMore: true,
};

const startLoader = (state = initialState) => (
  {...state, loading: true}
)

const stopLoader = (state = initialState) => (
  {...state, loading: false}
)

const messagesSuccess = (state = initialState, action) => {
  const {messages} = action;
  const {list} = state;
  const data = {};
  messages.forEach(message => {
    data[message.id] = message;
  })
  return {...state, list: {...list, ...data}, loading: false, hasMore: messages.length > 0};
};

const messageCreateRequest = (state = initialState) => (
  {...state, loading: true, createSuccess: false}
)

const messageCreateSuccess = (state = initialState, action) => {
  const {messages} = action;
  const {list} = state;
  const data = list;
  messages.forEach(msg => {
    data[msg.id] = msg;
  })

  return {...state, list: data, loading: false, createSuccess: true, hasMore: messages.length > 0};
}

const messageCreateFailure = (state = initialState)  => (
  {...state, loading: false, createSuccess: false}
)

const messagesDeleteSuccess = (state = initialState, action) => {
  const {id} = action;
  console.log(action)
  const {list} = state;
  delete list[id];

  const messages = Object.values(list)
  console.log(state)
  const data = {};
  console.log(data)

  messages.forEach(message => {
    data[message.id] = message;
  })
  return {...state, list: data, loading: false, deleteSuccess: true, hasMore: messages.length > 0};
};

const messagesModifySuccess = (state = initialState, action) => {
  const {messages} = action;
  const {list} = state;
  const data = list;

  return {...state, list: data, loading: false, modifySuccess: true, hasMore: messages.length > 0};
}

export default createReducer(initialState, {
  [types.MESSAGES_REQUEST]: startLoader,
  [types.MESSAGES_SUCCESS]: messagesSuccess,
  [types.MESSAGES_FAILURE]: stopLoader,
  [types.MESSAGES_CREATE_REQUEST]: messageCreateRequest,
  [types.MESSAGES_CREATE_SUCCESS]: messageCreateSuccess,
  [types.MESSAGES_CREATE_FAILURE]: messageCreateFailure,
  [types.MESSAGES_DELETE_REQUEST]: startLoader,
  [types.MESSAGES_DELETE_SUCCESS]: messagesDeleteSuccess,
  [types.MESSAGES_DELETE_FAILURE]: stopLoader,
  [types.MESSAGES_MODIFY_REQUEST]: startLoader,
  [types.MESSAGES_MODIFY_SUCCESS]: messagesModifySuccess,
  [types.MESSAGES_MODIFY_FAILURE]: stopLoader,
});

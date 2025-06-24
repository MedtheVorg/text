/* Service utils */
import axios from "axios";
import AxiosLogger from "axios-logger";
import {
  ApolloClient,
  ApolloLink,
  InMemoryCache,
  HttpLink,
  gql,
} from "apollo-boost";

import { call, put, select } from "redux-saga/effects";

/** GRAPHQL */
const httpLink = new HttpLink({
  uri: `${process.env.REACT_APP_GRAPHQL_API_URL}/v1/graphql`,
});

const defaultOptions = {
  watchQuery: {
    fetchPolicy: "no-cache",
    errorPolicy: "ignore",
  },
  query: {
    fetchPolicy: "no-cache",
    errorPolicy: "all",
  },
};
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  defaultOptions: defaultOptions,
});

/** GRAPHQL - MUTATION */
export const mutation = ({ queryString, headers = {} }) =>
  client
    .mutate({
      mutation: gql`
        ${queryString}
      `,
      context: {
        headers: headers,
      },
    })
    .then(({ data: response }) => {
      return Promise.all([null, response]);
    })
    .catch((error) => {
      return Promise.resolve([error]);
    });

/** GRAPHQL - QUERY */
export const query = ({ queryString, headers = {} }) =>
  client
    .query({
      query: gql`{${queryString}}`,
      context: {
        headers: headers,
      },
      // ... other options
    })
    .then(({ data: response }) => {
      return Promise.all([null, response]);
    })
    .catch((error) => {
      return Promise.resolve([error]);
    });

/** Method types */
export const methods = {
  GET: "get",
  POST: "post",
  PUT: "put",
  PATCH: "patch",
  DELETE: "delete",
};

export const fetch = ({
  method,
  url,
  data = {},
  params = {},
  headers = {},
  responseType,
  uploadCallBack = (e) => {},
}) => {
  console.log(`${method}: ${url}`);
  let instance = axios.create();
  instance.interceptors.request.use(AxiosLogger.requestLogger);

  instance.interceptors.response.use(AxiosLogger.responseLogger, (err) => {
    // write down your error intercept.
    console.log(err);
    return AxiosLogger.errorLogger(err);
  });

  instance.defaults.headers.common = {};
  const { cancelToken } = params;
  delete params.cancelToken;

  return instance(
    {
      baseURL: process.env.REACT_APP_BASE_API_URL,
      method: method,
      url: url,
      data: data,
      params: params,
      cancelToken: cancelToken,
      responseType,
      headers: {
        ...headers,
        "Access-Control-Allow-Origin": "*",
        Accept: "*/*",
      },
      onUploadProgress: (progressEvent) => uploadCallBack(progressEvent),
    },
    { crossdomain: true }
  )
    .then((response) => {
      return Promise.all([null, response]);
    })
    .catch((error) => {
      // Fix proposed by TNU when error.response = undefined (for NetworkError)
      if (error.response) {
        return Promise.resolve([error]);
      }
      return Promise.resolve([{ response: { status: 500 } }]);
    });
};

/** FILE */
export const fileFromObjectURL = (objectURL) => {
  return axios({
    method: "get",
    url: objectURL, // blob url eg. blob:http://127.0.0.1:8000/e89c5d87-a634-4540-974c-30dc476825cc
    responseType: "blob",
  });
};

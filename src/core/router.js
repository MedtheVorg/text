import React from "react";
import { Redirect, Route, Switch } from "react-router";
import { ConnectedRouter } from "connected-react-router";

import {
  ErrorBoundary,
  Home,
  Authentication,
  Users,
  Addresses,
  AddressCreate,
  Auxiliaries,
  Messages,
  MessageCreate,
  UserCreate,
  AuxiliaryCreate,
  UserDetails,
} from "../ui/screens";

import { pathResolver } from "../utils";
import { history } from "./history";
import store from "./store";

// HOC that redirects if an unauthenticated user try to reach a protected route
const AuthRoute = ({ component: Component, ...rest }) => {
  // fixme: Add your own validation logic for auth pages (ex. a valid token)
  const { jwt } = store.getState().auth;

  return (
    <Route
      {...rest}
      render={(props) =>
        jwt ? (
          <ErrorBoundary>
            <Component {...props} {...rest} />
          </ErrorBoundary>
        ) : (
          <Redirect to={{ pathname: "/login", state: { ...rest.location } }} />
        )
      }
    />
  );
};

// HOC that test if a resource is available
const ResourceRoute = ({ component: Component, resPath, ...rest }) => {
  const { id = null } = rest.computedMatch.params;
  const { accessToken } = store.getState().auth;
  const list = pathResolver(resPath, store.getState());
  const resExists =
    list && list.findIndex((res) => res.id.toString() === id) !== -1;

  return (
    <Route
      render={(props) =>
        accessToken && resExists ? (
          <ErrorBoundary>
            <Component {...props} {...rest} />
          </ErrorBoundary>
        ) : (
          <Redirect to={{ pathname: "/", state: { ...rest.location } }} />
        )
      }
    />
  );
};

// Main router which handle user navigation
const Router = () => {
  return (
    <ConnectedRouter history={history}>
      <Switch>
        <Route exact path={"/login"} component={Authentication} />
        <AuthRoute exact path={"/"} component={Home} />
        <AuthRoute exact path={"/auxiliaries"} component={Auxiliaries} />
        <AuthRoute
          exact
          path={"/auxiliaries/add"}
          component={AuxiliaryCreate}
        />
        <AuthRoute
          exact
          path={"/auxiliaries/:id"}
          component={AuxiliaryCreate}
        />
        <AuthRoute exact path={"/addresses"} component={Addresses} />
        <AuthRoute exact path={"/addresses/add"} component={AddressCreate} />
        <AuthRoute exact path={"/addresses/:id"} component={AddressCreate} />
        <AuthRoute exact path={"/users"} component={Users} />
        <AuthRoute exact path={"/users/add"} component={UserCreate} />
        <AuthRoute exact path={"/users/edit/:id"} component={UserCreate} />
        <AuthRoute exact path={"/users/details/:id"} component={UserDetails} />
        <AuthRoute exact path={"/messages/add"} component={MessageCreate} />
        <AuthRoute exact path={"/messages"} component={Messages} />
        <AuthRoute exact path={"/messages/:id"} component={Messages} />
        <Route component={() => <div>404</div>} />
      </Switch>
    </ConnectedRouter>
  );
};

export default Router;

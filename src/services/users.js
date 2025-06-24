import { methods, query, mutation } from "../utils";
import { authenticatedService, service } from "./middleware";

const { POST } = methods;

const routes = {
  create: () => "api/users",
  resetPassword: (userId) => `admin/reset_user_password/${userId}`,
};

/**
 * GRAPHQL MUTATION
 */

/**
 * SERVICES
 */
export default {
  createUser: function* (user, type = "helped_user") {
    return yield authenticatedService(POST, routes.create(), {
      email: user.email,
      password: user.password,
      username: `${user.firstname} ${user.lastname}`,
      type,
    });
  },
  resetPassword: (userId, { newPassword }) => {
    return authenticatedService(POST, routes.resetPassword(userId), {
      password: newPassword,
    });
  },
};

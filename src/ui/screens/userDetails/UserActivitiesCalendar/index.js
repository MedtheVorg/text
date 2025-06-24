import { connect } from "react-redux";
import UserActivitiesCalendar from "./UserActivitiesCalendar";
import {
  UserActivitiesSelectors,
  UserActivitiesActions,
} from "../../../../redux/user-activities";

export default connect(
  (state, { user }) => ({
    loading: UserActivitiesSelectors.isLoading(state),
    activitiesList: UserActivitiesSelectors.getActivities(state, user),
  }),
  (dispatch) => ({
    getActivities: ({ userId, from, to }) =>
      dispatch(
        UserActivitiesActions.userActivitiesRequest({ userId, from, to })
      ),
  })
)(UserActivitiesCalendar);

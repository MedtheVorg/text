const isLoading = (state) => {
  return state.userActivities.loading;
};

const getActivities = (state, helpedUser) => {
  const activitiesList = state.userActivities.list;
  const list = Object.keys(activitiesList).filter(
    (key) => activitiesList[key].user_id === helpedUser.user_id
  );
  return list.map((key) => activitiesList[key]);
};

const UserActivitiesSelectors = {
  isLoading,
  getActivities,
};

export default UserActivitiesSelectors;

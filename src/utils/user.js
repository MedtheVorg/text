const getUserDisplayName = (user) => {
  if (!user) {
    return "";
  }
  if (user.surname) {
    return user.surname;
  }
  return `${user.firstname} ${user.lastname}`;
};

export { getUserDisplayName };

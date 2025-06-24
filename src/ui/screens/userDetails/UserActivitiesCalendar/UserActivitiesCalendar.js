import React, { useState } from "react";
import { Calendar, Statistic, Skeleton, Typography } from "antd";
import moment from "moment";

import "./UserActivitiesCalendar.css";
import DailyActivitiesModal from "../DailyActivitiesModal";
import { useEffect } from "react";

const getActivitiesFromDate = (activitiesList, date) => {
  if (!date) {
    return [];
  }
  return activitiesList.filter((activity) =>
    moment(activity.created_at).isSame(date, "day")
  );
};
const getValue = (activitiesList, date) => {
  return getActivitiesFromDate(activitiesList, date).length;
};

const now = moment();
function dateCellRender(loading, activitiesList) {
  return (date) => {
    if (loading) {
      return <Skeleton paragraph={false} />;
    }
    const currentDate = moment(date);
    if (currentDate.isAfter(now, "day")) {
      return "-";
    }
    const value = getValue(activitiesList, currentDate);
    return (
      <Statistic
        value={value}
        valueStyle={{
          color: value === 0 ? "#999" : "initial",
        }}
      />
    );
  };
}

const useDelay = (value, delayInMs) => {
  const [delayedValue, setDelayedValue] = useState(value);
  useEffect(() => {
    let timeout;
    const removeTimeout = () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
    if (!value) {
      removeTimeout();
      setDelayedValue(value);
    } else {
      timeout = setTimeout(() => {
        setDelayedValue(value);
      }, delayInMs);
    }
    return removeTimeout;
  }, [value, delayInMs]);
  return delayedValue;
};
const UserActivitiesCalendar = ({
  getActivities,
  user,
  loading,
  activitiesList,
}) => {
  const [currentDate, setCurrentDate] = useState(now);
  const [selectedDate, setSelectedDate] = useState(undefined);
  const loadingForMoreThan400ms = useDelay(loading, 400);
  useEffect(() => {
    getActivities({
      userId: user.user_id,
      from: moment(currentDate).startOf("month").toISOString(),
      to: moment(currentDate).endOf("month").toISOString(),
    });
  }, [currentDate]);

  return (
    <React.Fragment>
      <Calendar
        dateCellRender={dateCellRender(loadingForMoreThan400ms, activitiesList)}
        onPanelChange={(date) => {
          setCurrentDate(date);
        }}
        onSelect={(date) => {
          if (date.isAfter(now, "day")) {
            return;
          }
          setSelectedDate(date);
        }}
      />
      <DailyActivitiesModal
        open={!!selectedDate}
        onClose={() => {
          setSelectedDate(undefined);
        }}
        date={selectedDate}
        user={user}
        activities={getActivitiesFromDate(activitiesList, selectedDate)}
      />
    </React.Fragment>
  );
};

export default UserActivitiesCalendar;

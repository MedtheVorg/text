import React from "react";
import moment from "moment";
import { Modal, Timeline } from "antd";
import { getUserDisplayName } from "../../../../utils/user";

const DailyActivitiesModal = ({ open, user, date, onClose, activities }) => {
  return (
    <Modal
      visible={open}
      onCancel={onClose}
      title={
        open &&
        `Activités de ${getUserDisplayName(user)} le ${date.format("LL")}`
      }
    >
      <div>
        Le {date && date.format("LL")}, {getUserDisplayName(user)} a interagit{" "}
        <strong>{activities.length}</strong> fois avec l'application AMI Aidé.
      </div>
      {activities.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <Timeline>
            {activities.map((activity) => (
              <Timeline.Item key={activity.id}>
                {moment(activity.created_at).format("LT")} -{" "}
                {activity.event_type}
              </Timeline.Item>
            ))}
          </Timeline>
        </div>
      )}
    </Modal>
  );
};

export default DailyActivitiesModal;

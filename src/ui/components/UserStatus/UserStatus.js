import React from "react";
import { Tag } from "antd";
import moment from "moment";

export const LABEL_MAP = {
  draft: "En attente de validation",
  accepted: "Compte actif",
  refused: "Compte suspendu",
};

const COLOR_MAP = {
  draft: "rgb(165, 162, 160)",
  accepted: "rgb(49, 144, 255)",
  refused: "rgba(255, 0, 0, 0.78)",
  expired: "gold",
};

const DISPLAYED_LABEL_MAP = {
  ...LABEL_MAP,
  expired: "Compte expiré",
};

const getIsExpired = (status, createdAt) => {
  if (status !== "draft") {
    return false;
  }
  const createdAtObj = moment(createdAt);
  const now = moment();
  if (now.diff(createdAtObj, "days") >= 30) {
    return true;
  }
  return false;
};

const UserStatus = ({ status, createdAt }) => {
  const isExpired = getIsExpired(status, createdAt);
  const finalStatus = isExpired ? "expired" : status;
  return (
    <Tag color={COLOR_MAP[finalStatus]}>{DISPLAYED_LABEL_MAP[finalStatus]}</Tag>
  );
};

export default UserStatus;

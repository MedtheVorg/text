import React from "react";
import { Icon } from "antd";
import "antd/lib/icon/style/css";

const ViewButton = ({ onClick }) => {
  return (
    <a>
      <Icon
        type="eye"
        theme="outlined"
        style={{ color: "blue" }}
        onClick={onClick}
      />
    </a>
  );
};

export default ViewButton;

import React from "react";
import { Card } from "antd";
import "antd/lib/card/style/css";

class CardDetails extends React.Component {
  render() {
    const { children, ...otherProps } = this.props;

    return (
      <div>
        <Card bordered={true} style={{ background: "#fff" }} {...otherProps}>
          {children}
        </Card>
      </div>
    );
  }
}

export default CardDetails;

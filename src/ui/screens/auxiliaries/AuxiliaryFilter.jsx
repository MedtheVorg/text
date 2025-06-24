import React, { useState } from "react";
import { Input, Button, Form, Icon } from "antd";

const { Search } = Input;

export default ({ onFilter, onReset, onExport }) => {
  const [value, setValue] = useState("");

  const resetHandler = () => {
    onReset();
    setValue("");
  };

  const onSearch = (value) => {
    setValue(value);
    onFilter({ value: value });
  };

  return (
    <div>
      <Form layout="inline" className="FormFilter">
        <Form.Item>
          <Search
            placeholder="Saisissez votre recherche"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onSearch={onSearch}
            enterButton
          />
        </Form.Item>
        <Button style={{ marginLeft: "1.5%" }} onClick={resetHandler}>
          Reset
        </Button>
        <br />{" "}
        <div style={{ flex: 1 }}>
          <Button style={{ float: "right" }} onClick={onExport}>
            <Icon type="download" /> Export
          </Button>
        </div>
      </Form>
    </div>
  );
};

import React, { useState } from 'react';
import { Select } from 'antd';
import { countries } from 'countries-list';
export default ({ style, value, onChange }) => {

    const { Option, OptGroup } = Select;

    const [country, setCountry] = useState(value)

    function handleChange(val) {
        setCountry(val)
        onChange(val)
    }

    function onBlur() {
    }

    function onFocus() {
    }

    function onSearch(val) {
    }

    var keys = Object.keys(countries)
    return (

        <div>
            <Select
                showSearch
                placeholder="Choisir un pays"
                optionFilterProp="children"
                onChange={handleChange}
                onFocus={onFocus}
                onBlur={onBlur}
                onSearch={onSearch}
                value={country}
                filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            >

                {
                    keys.map((key) => <Option value={key}>{`${countries[key].emoji} ${countries[key].name}`}</Option>)
                }

            </Select>
        </div>

    )}
import React from 'react';
import { Select } from 'antd';
import { languagesAll } from 'countries-list';

class LanguagesSelect extends React.Component {

    render() {

        const { Option, OptGroup } = Select;

        function onChange(value) {
        }
    
        function onBlur() {
        }
    
        function onFocus() {
        }
    
        function onSearch(val) {
        }

        var keys = Object.keys(languagesAll)
        return (

            <div>
                <Select
                    showSearch
                    style={{ width: 230 }}
                    placeholder="Select a language"
                    optionFilterProp="children"
                    onChange={onChange}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onSearch={onSearch}
                    filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                >

                {   
                    keys.map( (key) =>  <Option value={key}>{languagesAll[key].name}</Option>)
                }  

                </Select>
            </div>

        );
    }
}

export default LanguagesSelect;
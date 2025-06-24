import React, { useState } from 'react'
import { Row, Input, Select, Typography } from 'antd'


export default ({ value, recipe, onChange }) => {

    const [breakfast, setBreakfast] = useState((value && value.breakfast) || [])
    const [breakfastFree, setBreakFastFree] = useState((value && value.breakfastFree) || "");
    const [lunch, setLunch] = useState((value && value.lunch) || [])
    const [lunchFree, setLunchFree] = useState((value && value.lunchFree) || "");
    const [appetizer, setAppetizer] = useState((value && value.appetizer) || [])
    const [appetizerFree, setAppetizerFree] = useState((value && value.appetizerFree) || "");
    const [diner, setDiner] = useState((value && value.diner) || [])
    const [dinerFree, setDinerFree] = useState((value && value.dinerFree) || "");

    const { Title } = Typography
    const { Option } = Select

    const onValueChange = () => {
        onChange({
            day: value.day,
            breakfast: breakfast,
            breakfastFree: breakfastFree,
            lunch: lunch,
            lunchFree: lunchFree,
            appetizer: appetizer,
            appetizerFree: appetizerFree,
            diner: diner,
            dinerFree: dinerFree,
        })
    }

    const onBreakfastChange = (value) => {
        setBreakfast(value)
        onValueChange()
    }
    const onBreakfastFreeChange = (value) => {
        setBreakFastFree(value)
        onValueChange()
    }
    const onLunchChange = (value) => {
        setLunch(value)
        onValueChange()
    }
    const onLunchFreeChange = (value) => {
        setLunchFree(value)
        onValueChange()
    }
    const onAppetizerChange = (value) => {
        setAppetizer(value)
        onValueChange()
    }
    const onAppetizerFreeChange = (value) => {
        setAppetizerFree(value)
        onValueChange()
    }
    const onDinerChange = (value) => {
        setDiner(value)
        onValueChange()
    }
    const onDinerFreeChange = (value) => {
        setDinerFree(value)
        onValueChange()
    }

    return (
            <Row>
                <Title level={4} style={{ textAlign: 'left', marginTop: '2%' }}>{value.day}</Title>
                <Select title="Obligatoire" mode="multiple" placeholder="Petit-Déjeuner" value={breakfast} onChange={onBreakfastChange} style={{ width: '100%', marginTop: '2%' }}>
                    {recipe.filter((i) => { return (i.tags || []).includes("Petit-déjeuner") }).map(i => <Option value={i.id} key={i.id}>{i.title}</Option>)}
                </Select>
                <span><Input title="Extras Petit Déjeuner" placeholder="Extras Petit Déjeuner" value={breakfastFree} onChange={(e) => onBreakfastFreeChange(e.target.value)} style={{ marginTop: '1%' }} /></span>
                <Select title="Obligatoire" mode="multiple" placeholder="Déjeuner" value={lunch} onChange={onLunchChange} style={{ width: '100%', marginTop: '1%' }} >
                    {recipe.filter((i) => { return (i.tags || []).includes("Déjeuner") }).map(i => <Option value={i.id} key={i.id}>{i.title}</Option>)}
                </Select>
                <span><Input title="Extras Déjeuner" placeholder="Extras Déjeuner" value={lunchFree} onChange={(e) => onLunchFreeChange(e.target.value)} style={{ marginTop: '1%' }} /></span>
                <Select title="Obligatoire" mode="multiple" placeholder="Collation" value={appetizer} onChange={onAppetizerChange} style={{ width: '100%', marginTop: '1%' }} >
                    {recipe.filter((i) => { return (i.tags || []).includes("Collation") }).map(i => <Option value={i.id} key={i.id}>{i.title}</Option>)}
                </Select>
                <span><Input title="Extras Collation" placeholder="Extras Collation" value={appetizerFree} onChange={(e) => onAppetizerFreeChange(e.target.value)} style={{ marginTop: '1%' }} /></span>
                <Select title="Obligatoire" mode="multiple" placeholder="Diner" value={diner} onChange={onDinerChange} style={{ width: '100%', marginTop: '1%' }} >
                    {recipe.filter((i) => { return (i.tags || []).includes("Diner") }).map(i => <Option value={i.id} key={i.id}>{i.title}</Option>)}
                </Select>
                <span><Input title="Extras Diner" placeholder="Extras Diner" value={dinerFree} onChange={(e) => onDinerFreeChange(e.target.value)} style={{ marginTop: '1%' }} /></span>
            </Row>
    );
}
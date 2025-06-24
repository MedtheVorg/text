import React, { useState, useEffect } from 'react';

import BasicLayout from '../../layouts/BasicLayout';
import { Card } from '../../components/card'

import { Button, Icon, Steps, Divider, message, Row, Col } from 'antd'
import MessageForm from '../../components/messageForm';
import VideoForm from '../../components/videoForm';
import { bigIntLiteral } from '@babel/types';

import moment from 'moment'

const { Step } = Steps;
const ButtonGroup = Button.Group;

const momentDiffuseMapping = [
  "Aujourd'hui",
  "Demain",
  "Une fois par semaine",
  "Tous les jours"
]

export default ({ navigateTo, data }) => {

  const { message, video } = data
  const imgURL = message.imgURL ? URL.createObjectURL(message.imgURL.originFileObj) : null

  console.log(data)
  const {helped_user, subject, activity, locate, reccurence, moment_diffuse, range_date, time_diffuse} = message
  const { firstname, lastname } = helped_user
  const nowDate = moment().format("dddd, MMMM Do YYYY")
  const nowTime = moment().format("h:mm")
  const user = `${firstname} ${lastname}`
  const timeDiffuse = time_diffuse.format("h:mm")
  console.log(data)
  //const text =         
  return (
    <Row gutter={16}>
      <Col span={8}>
        <div style={{textAlign: 'center'}}>
          <video style={{ width: '100%', height: '100%' }} src={video} controls />
        </div>
      </Col>
      <Col span={4}></Col>
      <Col span={12}>
        <div style={{textAlign: 'center'}}>
          <span>
            {`Bonjour ${user}, nous sommes ${nowDate} il est ${nowTime}.\nPenser à  ${activity}, ${reccurence} ${momentDiffuseMapping[moment_diffuse]} ${timeDiffuse}\n${locate}`}
          </span>
          <Divider />
          <img style={{ width: '100%', height: '100%' }} src={imgURL} />
        </div>
      </Col>
    </Row>
  )
};
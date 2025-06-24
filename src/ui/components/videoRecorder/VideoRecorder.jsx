import React from 'react'
import Webcam from "react-webcam"
import ReactMediaRecorder from "react-media-recorder";

import { Form, Icon, Upload, message, Button, Divider, Tabs, Typography, Empty } from 'antd';
export default ({onStop}) => (
  <div>
    <ReactMediaRecorder
      video
      render={({ status, startRecording, stopRecording, mediaBlob }) => {
      if (mediaBlob) {onStop(mediaBlob)}
      return (
        <div>
          {status == "idle" && <>

            <p><Icon style={{fontSize: 24}} type="play-circle" theme="filled" onClick={startRecording} /></p>
            <br />
            <Webcam />
          </>}
          {status == "recording" && <>
          <p><Icon style={{fontSize: 24}} type="pause-circle" theme="filled" onClick={stopRecording} /></p>
          <br />
            <Webcam />
          </>}
          {status == "stopped" && <>
          <p><Icon style={{fontSize: 24}} type="play-circle" theme="filled" onClick={startRecording} /></p>
          <br />
            <video src={mediaBlob} controls />
          </>}

        </div>
      )}}
    />
  </div>
);
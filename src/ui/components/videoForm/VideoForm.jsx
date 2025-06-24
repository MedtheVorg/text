import React, { useState } from 'react'
import { Form, Icon, Upload, message, Button, Divider, Tabs, Typography, Empty } from 'antd';
import { CountrySelect } from '../countrySelect';

import VideoRecorder from '../../components/videoRecorder';
const { Dragger } = Upload;
const { TabPane } = Tabs;
const { Title } = Typography;
export default ({ form, value, onChange }) => {

  const [videoURL, setVideoURL] = useState(value)
  const [showWebcam, setShowWebcam] = useState(false)
  const [currentKey, setCurrentKey] = useState("1")
  const { getFieldDecorator } = form
 
  const props = {
    name: 'file',
    multiple: false,
    action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
    onChange(info) {
      const { status } = info.file;
      if (status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (status === 'done') {
        const url = URL.createObjectURL(info.file.originFileObj)
        //console.log(url)
        setVideoURL(url)
        onChange(url)
        message.success(`${info.file.name} file uploaded successfully.`);

      } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
  }

  const onStop = (blob) => {
    //console.log(blob)
    setVideoURL(blob)
    onChange(blob)
    // Do something with the blob file of the recording
  }

  return (
    <Form>
      
      <Tabs tabPosition={"left"} style={{ width: '100%' }} activeKey={currentKey} onChange={setCurrentKey}>
        <TabPane tab="Importer une vidéo" key="1">
          <Title level={4}>Vous pouvez Importer une vidéo ici</Title>
        
           { currentKey == "1" && <Dragger {...props}>
              <p className="ant-upload-drag-icon">
                <Icon type="inbox" />
              </p>
              <p className="ant-upload-text">Cliquer ou glisser une vidéo pour l'ajouter.</p>
              <p className="ant-upload-hint">
                Enregistrez vous pour donner plus d'indication ou simplement réciter votre message.
              </p>
  </Dragger> }
            <br />
            {videoURL != null && currentKey == "1" && <video src={videoURL} controls />}
            
          
        </TabPane>
        <TabPane tab="Enregistrer une vidéo" key="2">
          <Title level={4}>Créer une vidéo directement depuis votre webcam </Title>
          
          {showWebcam && currentKey == "2" && <VideoRecorder onStop={onStop} />}
          {!showWebcam &&
            <Button type="primary" onClick={() => setShowWebcam(true)}>
              Enregistrer une vidéo
        <Icon type="right" />
            </Button>
          }
        </TabPane>
      </Tabs>
        
      <br />
    </Form>

  );
}
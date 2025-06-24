import React, { useState } from 'react'
import { Form, Icon, Upload, message } from 'antd';
const { Dragger } = Upload;

export default ({value, onChange}) => {

  const [imgURL, setImgURL] = useState(value ? URL.createObjectURL(value.originFileObj) : null)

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
        console.log(url)
        setImgURL(url)
        onChange(info.file)
        message.success(`${info.file.name} file uploaded successfully.`);

      } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
  }
  return (
    <div>
      <Dragger {...props}>
        {imgURL != null && <img alt="example" style={{ width: '100%' }} src={imgURL} />}

      {imgURL == null && <>
        <p className="ant-upload-drag-icon">
          <Icon type="inbox" />
        </p>
        <p className="ant-upload-text">Cliquer ou glisser une image ici pour l'ajouter.</p>
        <p className="ant-upload-hint">
          Vous pouvez ajouter une image pour illustrer l'activité, le sujet ou la localisation du message.
          </p>
      
      </>}
        
      </Dragger>
    </div>
  )
}
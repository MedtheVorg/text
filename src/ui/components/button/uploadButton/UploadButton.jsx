import React, { useState } from 'react'
import { Upload, Icon } from 'antd'
import 'antd/lib/upload/style/css'

function getBase64(img, callback) {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result));
    reader.readAsDataURL(img);
}

const UploadButton = ({onChange, value}) => {


    const [image, setImage] = useState(value ? 'http://127.0.0.1:8000/storage/'+ value : null)

    const handleUploadChange = info => {
        if (info.file.status === 'uploading') {
            //this.setState({ loading: true });
            return;
        }
        if (info.file.status === 'done') {
            getBase64(info.file.originFileObj, imageUrl => {
                setImage(imageUrl)
                onChange(info.file.originFileObj)
                console.log(info.file)
                console.log(imageUrl)
            });
        }
    };

    const uploadButton = (
        <div style={{ width: '256px' }}>
            <Icon type=/*{this.state.loading ? 'loading' :*/ 'plus'/*}*/ style={{fontSize: '28px'}}/>
            <br/>
            <br/>
            <div>Cliquez ici pour sélectionner et importer votre fichier</div>
        </div>
    );

    return (

        <div>
            <Upload
                style={{ height: '147.5px' }}
                name="avatar"
                listType="picture-card"
                showUploadList={false}
                action="https://www.mocky.io/v2/5cc8019d300000980a055e76"
                onChange={handleUploadChange}
            >
                {image ? <img src={image} alt="avatar" height={'100%'}/> : uploadButton}
            </Upload>
        </div>
    );
}

export default UploadButton
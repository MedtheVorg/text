import React, { useState, useEffect } from "react";

import BasicLayout from "../../layouts/BasicLayout";
import { Card } from "../../components/card";

import { Result, Button, Icon, Steps, Divider, message, Spin } from "antd";
import MessageForm from "../../components/messageForm";
import VideoForm from "../../components/videoForm";
import { bigIntLiteral } from "@babel/types";
import Preview from "../../components/preview";

const { Step } = Steps;
const ButtonGroup = Button.Group;

var messageValues = {};
var videoURL = null;

export default ({
  navigateTo,
  createRequest,
  createSuccess,
  modifyRequest,
  loading,
  usersRequest,
  auxiliariesRequest,
  list,
  auxiliaries
}) => {
  const [current, setCurrent] = useState(0);
  const [status, setStatus] = useState("process");

  let messageForm = null;

  useEffect(() => {
    auxiliariesRequest();
    usersRequest();
  }, []);

  const stepsOnChange = value => {
    if (current == 3 || loading == true) return;

    onValidate(() => {
      if (value < current) {
        previous();
      } else if (value > current) {
        next();
      }
    });
  };

  const footer = (
    <div style={{ paddingRight: 50, paddingLeft: 50 }}>
      <Steps
        direction="horizontal"
        size="small"
        status={status}
        current={current}
        onChange={stepsOnChange}
      >
        <Step title="Message" />
        <Step title="Vidéo" />
        <Step title="Verification" />
        <Step title="Terminé" />
      </Steps>
      <br />
    </div>
  );

  /*const succeed = (
    
    )*/

  const next = () => {
    setStatus("process");
    setCurrent(current + 1);
  };

  const previous = () => {
    setStatus("process");
    setCurrent(current - 1);
  };

  const onVideoChange = value => {
    videoURL = value;
  };

  console.log("messageValues : ");
  console.log(messageValues);
  console.log(messageValues.id);
  console.log(messageValues.helped_user_id);

  const backToMessage = () => {
    messageValues = {};
    videoURL = null;
    navigateTo("/messages");
  };
  const onValidate = onSucceed => {
    switch (current) {
      case 0:
        messageForm.validateFields((err, values) => {
          if (!err) {
            messageValues = values;
            messageValues.helped_user = list[values.helped_user_id];
            console.log(messageValues);
            onSucceed();
          } else {
            console.log(err);
          }
        });
        break;
      case 1:
        if (videoURL == null) {
          message.error(`Vous devez ajouter une vidéo.`);
        } else {
          onSucceed();
        }
        break;
      case 2:
        // if (messageValues.user != "") {
        //     modifyRequest({ message: messageValues, video: videoURL })
        // }
        // else {
        createRequest({
          message: messageValues,
          video: videoURL,
          helped_user_id: messageValues.helped_user_id
        });
        //}
        break;

      case 3:
        onSucceed();
        break;
      default:
        break;
    }
  };

  if (current == 2 && createSuccess == true) {
    next();
  }
  return (
    <BasicLayout
      title={"Nouveau message"}
      current={"5"}
      bread={"Message:/messages;Nouveau:/messages/add"}
      footer={footer}
    >
      <Spin spinning={loading}>
        <Card>
          {current == 0 && (
            <MessageForm
              values={messageValues}
              ref={form => {
                messageForm = form;
              }}
              helped_user_id={Object.values(list)}
              auxiliaries={Object.values(auxiliaries)}
            />
          )}
          {current == 1 && (
            <VideoForm value={videoURL} onChange={onVideoChange} />
          )}
          {current == 2 && (
            <Preview data={{ message: messageValues, video: videoURL }} />
          )}
          {current == 3 && (
            <Result
              status="success"
              title="Le message a bien été enregistré."
              subTitle="Vous pouvez maintenant quitter ce formulaire."
              extra={[
                <Button
                  type="primary"
                  key="console"
                  onClick={() => backToMessage()}
                >
                  Retourner au messages
                </Button>
              ]}
            />
          )}

          <br />
          <br />
          <Divider />
          <div>
            {current != 3 && (
              <ButtonGroup>
                {current > 0 && (
                  <Button onClick={() => stepsOnChange(current - 1)}>
                    <Icon type="left" />
                    Précédent
                  </Button>
                )}
                <Button
                  type="primary"
                  onClick={() => stepsOnChange(current + 1)}
                >
                  {current == 2 ? "Terminé" : "Suivant"}
                  <Icon type="right" />
                </Button>
              </ButtonGroup>
            )}
          </div>
        </Card>
      </Spin>
    </BasicLayout>
  );
};

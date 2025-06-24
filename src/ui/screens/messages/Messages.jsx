import React, { useState, useEffect } from 'react';
import MessagesList from './MessagesList';
import MessageFilter from './MessageFilter'
import BasicLayout from '../../layouts/BasicLayout';
import { Card } from '../../components/card'

import { Button } from 'antd'

export default ({ list, loading, messagesRequest, messagesDeleteRequest, navigateTo }) => {

  const [filter, setFilter] = useState(null);

  useEffect(() => {
    messagesRequest({limit: 10, offset: 0})
  }, [])

  const applyFilter = (list) => {
    const data = Object.values(list)
    const value = filter && filter.value || ""
    if (value == "") {
      return data
    }

    let searching = value.toLowerCase()
    console.log(data)
    return data.filter((d) => {

      const subjet = d.subjet || ""
      const activite = d.activite || ""
      const moment = d.moment || ""
      const reccurence = d.reccurence || ""
      const auxFirstname = d.auxiliary && d.auxiliary.firstname || ""
      const auxLastname = d.auxiliary && d.auxiliary.lastname || ""
      const userFirstname = d.user && d.user.firstname || ""
      const userLastname = d.user && d.user.lastname || ""

      return (
        subjet.includes(searching) ||
        activite.includes(searching) ||
        moment.includes(searching) ||
        reccurence.includes(searching) ||
        auxFirstname.includes(searching) ||
        auxLastname.includes(searching) ||
        userFirstname.includes(searching) ||
        userLastname.includes(searching)
      )
    })
  }

  const onFilter = (filter) => { setFilter(filter) }
  const onResetFilter = () => { setFilter(null) }

  const onDelete = (message) => {
    messagesDeleteRequest(message.id)
  }

  const onModify = (message) => { navigateTo(`/messages/add`, message) }

  const onCreate = () => { navigateTo(`/messages/add`) }

  const extraLayout = (
    <Button onClick={onCreate} style={{ marginLeft: '1.5%' }} type="primary">Ajouter un message</Button>
  )

  return (
    <BasicLayout title={"Liste des messages"} current={"5"} bread={"Messages:/messages"} extra={[extraLayout]}>
      <Card>
        <MessageFilter onFilter={onFilter} onReset={onResetFilter} />
        <MessagesList loading={loading} items={applyFilter(list)} onDelete={onDelete} onModify={onModify} />
      </Card>
    </BasicLayout>
  )
};
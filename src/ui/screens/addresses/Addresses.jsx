import React, { useState, useEffect } from 'react';
import AddressesList from './AddressesList';
import AddressFilter from './AddressFilter'
import BasicLayout from '../../layouts/BasicLayout';
import { Card } from '../../components/card'

import { Button } from 'antd'

export default ({ list, loading, addressesRequest, navigateTo, addressesDeleteRequest }) => {

  const [filter, setFilter] = useState(null);

  useEffect(() => {
    addressesRequest({limit: 10, offset: 0})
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
    
      const city = d.city || ""
      const address1 = d.address1 || ""
      const address2 = d.address2 || ""
      const country = d.country || ""
      return (
        city.includes(searching) ||
        address1.includes(searching) ||
        address2.includes(searching) ||
        country.includes(searching)
      )
    })
  }

  const onFilter = (filter) => { setFilter(filter) }
  const onResetFilter = () => { setFilter(null) }

  const onDelete = (addr) => {
    console.log(addr)
    addressesDeleteRequest(addr.id)
  }

  const onModify = (addr) => {
    console.log(addr)
    navigateTo(`/addresses/${addr.id}`, addr)
  }

  const onAdd = () => {
    navigateTo(`/addresses/add`)
  }

  const extraLayout = (
    <Button onClick={onAdd} style={{ marginLeft: '1.5%' }} type="primary">Ajouter une addresse</Button>
  )

  return (
    <BasicLayout title={"Liste des adresses"} current={"4"} bread={"Adresses:/addresses"} extra={[extraLayout]}>
      <Card>
        <AddressFilter onFilter={onFilter} onReset={onResetFilter} />
        <AddressesList loading={loading} items={applyFilter(list)} onDelete={onDelete} onModify={onModify} />
      </Card>
    </BasicLayout>
  )
};
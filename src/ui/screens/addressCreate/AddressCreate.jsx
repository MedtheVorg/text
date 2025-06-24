import React, { useState, useEffect } from 'react';
 
import BasicLayout from '../../layouts/BasicLayout';
import { Card } from '../../components/card'

import { Button } from 'antd'
import { AddressForm } from '../../components';

export default ({ navigateTo, form, addressesCreateRequest, addressesModifyRequest }) => {

  const onValidate = (value) => {
    console.log(value)
    if (form.id == null) {
      addressesCreateRequest(value)
    }
    else {
      value.id = form.id
      addressesModifyRequest(value)
    }
  }

  return (
    <BasicLayout title={"Nouvelle addresse"} current={"4"} bread={"Adresses:/addresses;Create:/addresses/add"} >
      <Card>
        <AddressForm values={form} onValidate={onValidate}/>
      </Card>
    </BasicLayout>
  )
};
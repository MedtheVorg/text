import React, { Fragment } from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { SnackBar, GlobalLoader } from './ui/components'
import { Router, store } from './core'
import { register } from './serviceWorker'

import './assets/fonts/style.css'
import './assets/style.css'

import moment from 'moment'
import 'moment/locale/fr'
moment.locale('fr')

// App entry point
ReactDOM.render(
  <Provider store={store}>
    <Fragment>
      <Router/>
      <SnackBar/>
      <GlobalLoader/>
    </Fragment>
  </Provider>,
  document.getElementById('root')
);



register();
console.log("🚀 ~ register:", process.env.REACT_APP_BASE_API_URL)

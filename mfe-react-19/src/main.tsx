import React from 'react'
import App from './App'
import * as ReactDOMClient from 'react-dom/client'
import { hoistReactApp } from 'mfe-helpers/react'

// Define the custom element using a generic host-owned helper.
const cssUrl = new URL('mfe-react-19.css', import.meta.url).href;
hoistReactApp('mfe-react-19', { React, App, ReactDOMClient }, { cssUrls: cssUrl });

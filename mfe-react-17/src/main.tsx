import React from 'react'
import App from './App'
import { render, unmountComponentAtNode } from 'react-dom'
import { hoistReactApp } from 'mfe-helpers/react'

const cssUrl = new URL('mfe-react-17.css', import.meta.url).href;
// Pass explicit functions to prevent tree-shaking
hoistReactApp('mfe-react-17', { React, App, ReactDOM: { render, unmountComponentAtNode } as any }, { cssUrls: cssUrl });

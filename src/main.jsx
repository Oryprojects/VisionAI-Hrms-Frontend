import React from 'react';
import ReactDom from "react-dom/client";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom';
import "@fortawesome/fontawesome-free/css/all.min.css";
import './index.css'
import App from './App.jsx'

// Global fetch interceptor: routes localhost API calls to the configured backend URL
const LOCAL_API = 'http://localhost:8080';
const originalFetch = window.fetch;
window.fetch = function (url, options) {
    if (typeof url === 'string' && url.startsWith(LOCAL_API)) {
        const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
        url = url.replace(LOCAL_API, import.meta.env.VITE_API_URL || (isLocal ? LOCAL_API : ''));
    }
    return originalFetch.call(this, url, options);
};

createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    {/* <StrictMode> */}
    <App />
    {/* </StrictMode> */}
    </BrowserRouter>
,
)


import React from 'react';
import { createRoot } from 'react-dom/client';
import { PublicWebsite } from './components/marketing/PublicWebsite';
import './index.css';

if (!import.meta.env.DEV) throw new Error('Prévia disponível somente no desenvolvimento.');
createRoot(document.getElementById('root')!).render(<React.StrictMode><PublicWebsite /></React.StrictMode>);

import ReactDOM from 'react-dom/client';

import '@reverb/tailwind-config';
import '@reverb/themes';
import '@reverb/i18n';

import { startApp } from './startApp';

const root = ReactDOM.createRoot(document.getElementById('root')!);
await startApp(root);

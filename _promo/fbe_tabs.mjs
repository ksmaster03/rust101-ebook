import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
for (const p of b.contexts()[0].pages()) console.log(p.url().slice(0, 160));
await b.close();

// 构建：把 src/app.txt 放进 dist/（构建产物）
const fs = require('node:fs');
fs.mkdirSync('dist', { recursive: true });
fs.copyFileSync('src/app.txt', 'dist/app.txt');
console.log('build ok -> dist/app.txt');

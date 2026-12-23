// 测试：检查源码里的约定内容（不依赖构建产物）
const fs = require('node:fs');
const text = fs.readFileSync('src/app.txt', 'utf8').trim();
if (text !== 'hello from ci-test') {
  console.error('test failed: got ' + JSON.stringify(text));
  process.exit(1);
}
console.log('test ok');

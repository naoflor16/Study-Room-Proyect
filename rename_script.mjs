import fs from 'fs';
import path from 'path';

const renameFiles = (dir) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      renameFiles(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      fs.renameSync(fullPath, fullPath.replace('.jsx', '.tsx'));
    }
  }
};
renameFiles('./src');

if (fs.existsSync('./vite.config.js')) {
  fs.renameSync('./vite.config.js', './vite.config.ts');
}

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default {
  plugins: [tailwindcss({ config: join(__dirname, 'tailwind.config.js') }), autoprefixer()],
};

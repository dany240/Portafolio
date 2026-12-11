// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import basicSsl from '@vitejs/plugin-basic-ssl';

// https://astro.build/config
export default defineConfig({
    site: 'https://dany240.github.io',
    base: 'Portafolio_web',

    vite:{
        plugins:[tailwindcss(),basicSsl()],
        server: {
      https: true,
    },
    },
    
});

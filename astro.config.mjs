// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import basicSsl from '@vitejs/plugin-basic-ssl';

// https://astro.build/config
export default defineConfig({

    vite:{
        plugins:[tailwindcss(),basicSsl()],
        server: {
      https: true,
    },
    },
    
});

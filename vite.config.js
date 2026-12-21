import { defineConfig } from 'vite'
export default defineConfig({
 base:process.env.VITE_BASE_PATH || './',
 server:{host:'127.0.0.1',port:4262,strictPort:true},
 preview:{host:'127.0.0.1',port:4262,strictPort:true},
 build:{target:'es2022',cssCodeSplit:true,sourcemap:false},
})

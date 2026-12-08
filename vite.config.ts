import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })


export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server:
  {
    port: 1604, // Chọn cổng bạn muốn sử dụng
    host: '0.0.0.0', // Cho phép kết nối từ mọi IP trên mạng LAN
  },
  define:
  {
    __SERVER__: JSON.stringify(mode === 'development' ? 'http://localhost:11126' : 'https://vicientiez.onrender.com')
  }
}))
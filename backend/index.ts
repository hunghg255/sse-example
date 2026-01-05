import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors())

app.get('/events', (req, res) => {
  console.log('Client connected');

  // 1. Cấu hình quan trọng sse
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders() // Gửi ngay lập tức các header đã thiết lập

  // 2. Gửi dữ liệu sự kiện mỗi 1 giây
  // Format dữ liệu theo chuẩn SSE "data: <message>\n\n"
  const sendEvent = (data: string) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`)
  }

  // Gửi dữ liệu ngay khi kết nối
  const intervalId = setInterval(() => {
    const message = `Current server time is: ${new Date().toLocaleTimeString()}`
    sendEvent(message)
  }, 1000)

  // 3. Xử lý khi client ngắt kết nối, ko có cái này server sẽ gửi dữ liệu mãi mãi
  req.on('close', () => {
    console.log('Client disconnected');
    clearInterval(intervalId) // Dừng gửi dữ liệu khi client ngắt kết nối
    res.end()
  })
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})

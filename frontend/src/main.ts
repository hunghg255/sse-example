import './style.css'

let eventSource: EventSource


const start = () => {
  eventSource = new EventSource('http://localhost:3000/events')

  eventSource.onopen = (event) => {
    console.log('Connection to server opened.', event)
  }

  eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data)

    console.log({
      data
    });
    const messageEl = document.getElementById('message')
    if (messageEl) {
      messageEl.textContent = data
    }
  }

  eventSource.onerror = (event) => {
    console.error('EventSource failed:', event)
    // eventSource.close()
  }
}

start()

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1 id="message">Hello</h1>
  </div>
`


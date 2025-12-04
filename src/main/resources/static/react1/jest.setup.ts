import '@testing-library/jest-dom'

// Polyfill para TextEncoder/TextDecoder necesario para react-router
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util')
  global.TextEncoder = TextEncoder
  global.TextDecoder = TextDecoder
}




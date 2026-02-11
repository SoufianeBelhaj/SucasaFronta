import { http, passthrough } from 'msw'

const baseUrl = 'http://localhost:8080'

// MSW handlers that pass through to your real Spring Boot backend
// Use this during development if you need to intercept/modify requests
export const handlers = [
    // Pass all API calls through to the real backend
    http.all(`${baseUrl}/api/*`, () => {
        return passthrough()
    }),

    // Or you can selectively mock specific endpoints for testing
    // Example: Mock a slow endpoint for testing loading states
    // http.get(`${baseUrl}/api/logements`, async () => {
    //     await delay(2000) // Simulate slow network
    //     return passthrough()
    // }),

    // Example: Mock an error for testing error handling
    // http.post(`${baseUrl}/api/auth/login`, () => {
    //     return HttpResponse.json(
    //         { message: "Service temporarily unavailable" },
    //         { status: 503 }
    //     )
    // }),
]

// Helper function for delays
// const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

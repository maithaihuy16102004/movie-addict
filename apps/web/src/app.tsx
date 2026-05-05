import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router'

export function App() {
    const router = getRouter()
    return <RouterProvider router={router} />
}

import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'
import { z } from 'zod'

const searchSchema = z.object({
    q: z.string().optional(),
})

export const Route = createFileRoute('/(public)/search/')({
    validateSearch: searchSchema,
    component: lazyRouteComponent(() => import('./SearchComponent').then(m => m.SearchPage)),
})

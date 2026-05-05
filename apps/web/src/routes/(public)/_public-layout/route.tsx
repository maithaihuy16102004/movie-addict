import { createRoute, Outlet } from '@tanstack/react-router'
import { Route as RootRoute } from '../../__root'

export const Route = createRoute({
    getParentRoute: () => RootRoute,
    id: '(public)',
    component: PublicLayout,
})

function PublicLayout() {
    return (
        <div>
            <Outlet />
        </div>
    )
}

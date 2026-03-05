import { ReactNode } from "react"

type DashBoardSlotType = {
    sidebar: ReactNode
    analytic: ReactNode
    team: ReactNode
    children: ReactNode
}

export default function DashboardLayout({
    sidebar,
    analytic,
    team,
    children
}: DashBoardSlotType) {

    return (
        <>
            {sidebar}
            {analytic}
            {team}
            {children}
        </>
    )
}
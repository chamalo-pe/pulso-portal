import { lazy, type ComponentType } from "react";
import type { IconType } from "react-icons";
import { MdOutlineDashboard } from "react-icons/md";
import { PiUsersLight } from "react-icons/pi";
import { Roles } from "../constants/role";
import { IoIosSettings } from "react-icons/io";

const DashboardPage = lazy(() =>
    import("../views/Dashboard/DashboardPage").then(module => ({
        default: module.DashboardPage,
    })),
);

const MembersPage = lazy(() =>
    import("../views/Members/MembersPage").then(module => ({
        default: module.MembersPage,
    })),
);

const SetGymPage = lazy(() =>
    import("../views/Setting/SetGym/SetGymPage").then(module => ({
        default: module.SetGymPage,
    })),
);

const SetUsersPage = lazy(() =>
    import("../views/Setting/SetUsers/SetUsersPage").then(module => ({
        default: module.SetUsersPage,
    })),
);

type PageRoute = {
    id: string;
    label: string;
    to: string;
    Component: ComponentType;
    allowedRoles: readonly number[];
    showInSidebar?: boolean;
};

type MenuItem =
    | (PageRoute & {
        icon: IconType;
        children?: never;
    })
    | {
        id: string;
        label: string;
        icon: IconType;
        children: PageRoute[];
        to?: never;
    };

export type MenuSection = {
    id: string;
    title: string;
    items: MenuItem[];
};

export const appSections: MenuSection[] = [
    {
        id: "general",
        title: "General",
        items: [
            {
                id: "dashboard",
                label: "Dashboard",
                to: "/dashboard",
                icon: MdOutlineDashboard,
                Component: DashboardPage,
                allowedRoles: [Roles.Admin, Roles.Receptionist],
            },
        ],
    },
    {
        id: "gym",
        title: "Gestión del gimnasio",
        items: [
            {
                id: "members",
                label: "Socios",
                to: "/socios",
                icon: PiUsersLight,
                Component: MembersPage,
                allowedRoles: [Roles.Admin, Roles.Receptionist],
            },
        ],
    },
    {
        id: 'system',
        title: 'Sistema',
        items: [
            {
                id: 'setting',
                label: 'Configuración',
                icon: IoIosSettings,
                children: [
                    {
                        id: 'setGym',
                        label: 'Gimnasio',
                        to: '/configuracion/gimnasio',
                        Component: SetGymPage,
                        allowedRoles: [Roles.Admin]
                    },
                    {
                        id: 'setUsers',
                        label: 'Usuarios',
                        to: '/configuracion/usuarios',
                        Component: SetUsersPage,
                        allowedRoles: [Roles.Admin]
                    }
                ]
            },
        ],
    },
];

export const privateRoutes: PageRoute[] = appSections.flatMap(
    section =>
        section.items.flatMap<PageRoute>(item =>
            item.children ? item.children : [item],
        ),
);

const canShow = (route: PageRoute, role: number): boolean =>
    route.showInSidebar !== false &&
    route.allowedRoles.includes(role);

export const getSidebarSections = (
    role: number | undefined,
): MenuSection[] => {
    if (role === undefined) return [];

    return appSections
        .map(section => ({
            ...section,
            items: section.items.flatMap<MenuItem>(item => {
                if (item.children) {
                    const children = item.children.filter(child =>
                        canShow(child, role),
                    );

                    return children.length
                        ? [{ ...item, children }]
                        : [];
                }

                return canShow(item, role) ? [item] : [];
            }),
        }))
        .filter(section => section.items.length > 0);
};
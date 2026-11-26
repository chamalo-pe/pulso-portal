import type { IconType } from 'react-icons';
import { FaRegClipboard } from 'react-icons/fa';
import { IoIosSettings } from 'react-icons/io';
import {
    MdCardMembership,
    MdOutlineDashboard,
    MdFitnessCenter,
    MdOutlinePayment,
    MdBarChart,
} from 'react-icons/md';
import { PiUsersLight } from 'react-icons/pi';

type MenuLink = {
    label: string;
    to: string;
};

type MenuItem = {
    id: string;
    label: string;
    icon: IconType;
} & (
        | { to: string; children?: never }
        | { to?: never; children: MenuLink[] }
    );

type MenuSection = {
    id: string;
    title: string;
    items: MenuItem[];
};

export const sections: MenuSection[] = [
    {
        id: 'general',
        title: 'General',
        items: [
            {
                id: 'dashboard',
                label: 'Dashboard',
                to: '/dashboard',
                icon: MdOutlineDashboard,
            },
        ],
    },
    {
        id: 'gym',
        title: 'Gestión del gimnasio',
        items: [
            {
                id: 'members',
                label: 'Socios',
                to: '/socios',
                icon: PiUsersLight,
            },
            {
                id: 'plans',
                label: 'Planes y membresías',
                to: '/planes',
                icon: MdCardMembership,
            },
            {
                id: 'trainers',
                label: 'Entrenadores',
                icon: MdFitnessCenter,
                children: [
                    {
                        label: 'Entrenadores en turno',
                        to: '/entrenadores/turnos',
                    },
                    {
                        label: 'Desempeño',
                        to: '/entrenadores/desempeno',
                    },
                    {
                        label: 'Valoraciones',
                        to: '/entrenadores/valoraciones',
                    },
                    {
                        label: 'Historial de atenciones',
                        to: '/entrenadores/historial',
                    },
                ],
            },
            {
                id: 'evaluations',
                label: 'Evaluaciones físicas',
                to: '/evaluaciones',
                icon: FaRegClipboard,
            },
        ],
    },
    {
        id: 'bussiness',
        title: 'Negocio & pagos',
        items: [
            {
                id: 'payment',
                label: 'Pagos y renovaciones',
                to: '/pagos',
                icon: MdOutlinePayment
            },
            {
                id: 'sales',
                label: 'Ventas',
                to: '/ventas',
                icon: MdBarChart
            }
        ]
    },
    {
        id: 'system',
        title: 'Sistema',
        items: [
            {
                id: 'setting',
                label: 'Configuración',
                to: '/configuracion',
                icon: IoIosSettings,
            },
        ],
    },
];
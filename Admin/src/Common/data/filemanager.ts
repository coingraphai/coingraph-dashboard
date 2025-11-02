import avatar1 from "assets/images/users/avatar-1.jpg"
import avatar2 from "assets/images/users/avatar-2.jpg"
import avatar3 from "assets/images/users/avatar-3.jpg"
import avatar4 from "assets/images/users/avatar-4.jpg"
import avatar6 from "assets/images/users/avatar-6.jpg"
import avatar7 from "assets/images/users/avatar-7.jpg"
import avatar8 from "assets/images/users/avatar-8.jpg"
import avatar9 from "assets/images/users/avatar-9.jpg"
import avatar10 from "assets/images/users/avatar-10.jpg"

import gdrive from "assets/images/brands/google-drive.png"
import dropbox from "assets/images/brands/dropbox.png"
import compute from "assets/images/brands/cloud-computing.png"


// Sharred
const sharreddata = [
    {
        id: 1,
        type: "folder",
        name: "Work Presentation",
        size: "263.97 MB",
        icon: "bi bi-folder",
        color: "warning",
        members: [
            {
                email: "marydamron@judia.com",
                avatar: avatar4,
            },
            {
                email: "ronaldashmore@judia.com",
                avatar: avatar3,
            },
            {
                email: "williemoore@judia.com",
                avatarspell: "W",
                isInitial: true,
                prop: "bg-light text-primary"
            },
            {
                email: "More Member",
                avatarspell: "2+",
                isMore: true,
            },
        ]
    },
    {
        id: 2,
        type: "pdf",
        name: "Judia_invoice.pdf",
        size: "156.32 KB",
        icon: "bi bi-file-pdf",
        color: "danger",
        members: [
            {
                email: "ronaldashmore@judia.com",
                avatar: avatar2,
            },
            {
                email: "janicegarcia@judia.com",
                avatar: avatar6,
            }
        ]
    },
    {
        id: 3,
        type: "psd",
        name: "Judia_design.psd",
        size: "64.18 MB",
        icon: "bi bi-filetype-psd",
        color: "secondary",
        members: [
            {
                email: "josephine@judia.com",
                avatar: avatar10,
            },
            {
                email: "nicholas@judia.com",
                avatar: avatar8,
            },
            {
                email: "marydamron@judia.com",
                avatar: avatar4,
            },
        ]
    },
    {
        id: 4,
        type: "zip",
        name: "Velzon Admin",
        size: "64.18 MB",
        icon: "bi bi-file-zip",
        color: "primary",
        members: [
            {
                email: "jameswilliams@judia.com",
                avatar: avatar7,
            },
            {
                email: "almasteve@judia.com",
                avatarspell: "A",
                isInitial: true,
                prop: "bg-light text-primary"
            },
            {
                email: "You",
                avatar: avatar1,
            },
        ]
    },
    {
        id: 5,
        type: "psd",
        name: "Judia Design Kit.psd",
        size: "234.87 MB",
        icon: "bi bi-filetype-psd",
        color: "info",
        members: [
            {
                email: "alvinbrown@judia.com",
                avatar: avatar9,
            }
        ]
    },
    {
        id: 6,
        type: "doc",
        name: "Figma design system tutorial",
        size: "7.95 MB",
        icon: "bi bi-file-earmark-word",
        color: "primary",
        members: [
            {
                email: "alvinbrown@judia.com",
                avatar: avatar9,
            },
            {
                email: "janicegarcia@judia.com",
                avatar: avatar6,
            },
            {
                email: "jameswilliams@judia.com",
                avatar: avatar7,
            },
            {
                email: "More Member",
                avatarspell: "6+",
                isMore: true,
            }
        ]
    }
];

const recentfilewidget = [
    {
        id: 1,
        type: "folder",
        name: "Work Presentation",
        size: "263.97 MB",
        icon: "bi bi-folder",
        color: "warning",
    },
    {
        id: 2,
        type: "pdf",
        name: "Judia_invoice.pdf",
        size: "156.32 KB",
        icon: "bi bi-file-pdf",
        color: "danger",
    },
    {
        id: 3,
        type: "psd",
        name: "Judia_design.psd",
        size: "64.18 MB",
        icon: "bi bi-filetype-psd",
        color: "secondary",
    },
    {
        id: 4,
        type: "zip",
        name: "Judia Admin",
        size: "64.18 MB",
        icon: "bi bi-file-zip",
        color: "primary",
    }
];

const filetabledata = [
    {
        id: 1,
        checkbox: "1",
        checkid: "checkbox-1",
        type: "bi-file-earmark-word",
        name: "Figma design system tutorial",
        items: 3,
        sizeData: "7.95",
        size: "MB",
        date: "27 May, 2023",
        color: "info"
    },
    {
        id: 2,
        checkbox: "2",
        checkid: "checkbox-2",
        type: "bi-filetype-pdf",
        name: "Project Documents",
        items: 24,
        sizeData: "2.5",
        size: "MB",
        date: "15 Feb, 2023",
        color: "danger"
    },
    {
        id: 3,
        checkbox: "3",
        checkid: "checkbox-3",
        type: "bi-filetype-psd",
        name: "Judia Design Kit.psd",
        items: 148,
        sizeData: "234.87",
        size: "MB",
        date: "29 Jan, 2023",
        color: "primary"
    },
    {
        id: 4,
        checkbox: "4",
        checkid: "checkbox-4",
        type: "bi-filetype-mp4",
        name: "Velzon Docs Video.mp4",
        items: 19,
        sizeData: "149.33",
        size: "MB",
        date: "12 Nov, 2022",
        color: "warning"
    },
    {
        id: 5,
        checkbox: "4",
        checkid: "checkbox-5",
        type: "bi-filetype-gif",
        name: "Offline Pages.gif",
        items: 1,
        sizeData: "0.987",
        size: "MB",
        date: "12 Nov, 2022",
        color: "success"
    },
    {
        id: 6,
        checkbox: "4",
        checkid: "checkbox-6",
        type: "bi-filetype-svg",
        name: "home Pattern Wave.svg",
        items: 1,
        sizeData: "3.87",
        size: "MB",
        date: "19 Dec, 2022",
        color: "secondary"
    },
    {
        id: 7,
        checkbox: "4",
        checkid: "checkbox-6",
        type: "bi-filetype-scss",
        name: "_variables.scss",
        items: 1,
        sizeData: "0.234",
        size: "KB",
        date: "03 April, 2023",
        color: "danger"
    },
    {
        id: 8,
        checkbox: "4",
        checkid: "checkbox-6",
        type: "bi-file-earmark-zip",
        name: "Creating judia admin websites",
        items: 1,
        sizeData: "0.234",
        size: "KB",
        date: "03 April, 2023",
        color: "dark"
    },
    {
        id: 9,
        checkbox: "3",
        checkid: "checkbox-3",
        type: "bi-filetype-psd",
        name: "Judia Design Kit.psd",
        items: 148,
        sizeData: "234.87",
        size: "MB",
        date: "29 Jan, 2023",
        color: "primary"
    },
    {
        id: 10,
        checkbox: "4",
        checkid: "checkbox-4",
        type: "bi-filetype-mp4",
        name: "Velzon Docs Video.mp4",
        items: 19,
        sizeData: "149.33",
        size: "MB",
        date: "12 Nov, 2022",
        color: "warning"
    },
    {
        id: 11,
        checkbox: "4",
        checkid: "checkbox-4",
        type: "bi-filetype-psd",
        name: "Judia Design Kit.psd",
        items: 19,
        sizeData: "143",
        size: "MB",
        date: "10 jun, 2022",
        color: "primary"
    },
    {
        id: 12,
        checkbox: "3",
        checkid: "checkbox-3",
        type: "bi-filetype-gif",
        name: "Offline Pages.gif",
        items: 19,
        sizeData: "149.33",
        size: "MB",
        date: "14 Nov, 2022",
        color: "success"
    }
];

const cloudData = [
    {
        title: 'Google Drive',
        imageSrc: gdrive,
        storage: '205.32GB / 500GB',
        color: "success"
    },
    {
        title: 'Dropbox',
        imageSrc: dropbox,
        storage: '198.16GB / 800GB',
        color: "info"
    },
    {
        title: 'One Drive',
        imageSrc: compute,
        storage: '364.71GB / 800GB',
        color: "secondary"
    },
];

const folderData = [
    {
        title: 'Documents',
        icon: "bi bi-file-earmark-text",
        color: 'info',
    },
    {
        title: 'Images',
        icon: "bi bi-image",
        color: 'danger',
    },
    {
        title: 'Music (Audio)',
        icon: "bi bi-music-note-beamed",
        color: 'primary',
    },
    {
        title: 'Download',
        icon: "bi bi-download",
        color: 'secondary',
    },
];

const listData = [
    {
        title: 'Skote Design file.psd',
        size: '2.5 MB',
    },
    {
        title: 'Trip Photography',
        size: '276 MB',
    },
    {
        title: 'Judia Admin',
        size: '631 MB',
    },
    {
        title: 'Judia Docs',
        size: '32.19 MB',
    },
    {
        title: 'Skote Design file.psd',
        size: '2.5 MB',
    },
];

export { sharreddata, recentfilewidget, filetabledata, cloudData, folderData, listData }
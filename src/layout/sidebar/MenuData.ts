const menuAdmin = [
    {
        icon: "monitor",
        text: "Dashboard",
        link: "/dashboard",
    },
    {
        icon: "archived",
        text: "Master Data",
        subMenu: [
            {
                text: "Tahun Pelajaran",
                link: "/master-data/tahun-pelajaran",
            },
        ],
    },
    {
        icon: "building",
        text: "Profil Lembaga",
        link: '/data-lembaga'
    },
    {
        icon: "user",
        text: "Data Pendaftar",
        link: "/data-pendaftar",
    }
]

const menuDefault = [
    {
        icon: "monitor",
        text: "Beranda",
        link: "/",
    },
    {
        icon: "file-text",
        text: "Pendaftaran",
        link: "/pendaftaran",
    },
    {
        icon: "bell",
        text: "Pengumuman",
        link: "/pengumuman",
    },
    {
        icon: "printer",
        text: "Cetak",
        link: "/cetak-pendaftaran",
    },
    {
        icon: "download",
        text: "Unduhan",
        link: "/unduhan",
    }
];

export {menuDefault, menuAdmin } ;

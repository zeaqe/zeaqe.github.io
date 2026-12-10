import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Zeaqe Docs',
  description: 'Documentation.',
  lang: 'id-ID',
  cleanUrls: true, // Menghilangkan ekstensi .html di URL
  lastUpdated: true,

  // Gunakan '/' jika nama repo adalah username.github.io
  // Gunakan '/nama-repo/' jika memakai sub-repositori proyek
  base: '/',

  themeConfig: {
    siteTitle: 'Zeaqe Docs',

    // Pencarian lokal bawaan (tanpa butuh Algolia/server eksternal)
    search: {
      provider: 'local'
    },

    // Navigasi atas
    nav: [
      { text: 'Beranda', link: '/' },
      {
        text: 'Proyek',
        items: [
          { text: 'OpenVortex (Android HID)', link: '/openvortex/' }
        ]
      },
      { text: 'GitHub', link: 'https://github.com/zeaqe' }
    ],

    // Multi-Sidebar per Proyek
    sidebar: {
      '/openvortex/': [
        {
          text: 'OpenVortex',
          items: [
            { text: 'Pengenalan', link: '/openvortex/' },
            { text: 'Instalasi & OTG', link: '/openvortex/instalasi' },
            { text: 'Protokol USB HID', link: '/openvortex/protokol-hid' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zeaqe' }
    ],

    footer: {
      message: 'Dirilis di bawah Lisensi MIT.',
      copyright: '© 2026 Zeaqe'
    },

    outline: {
      label: 'Daftar Isi'
    },

    docFooter: {
      prev: 'Sebelumnya',
      next: 'Berikutnya'
    }
  }
})

import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme: ThemeUserConfig = {
  // [Basic]
  /** Title for your website. Will be used in metadata and as browser tab title. */
  title: 'Il Mio Portale',
  /** Will be used in index page & copyright declaration */
  author: 'Vincenzo Maggio',
  /** Description metadata for your website. Can be used in page metadata. */
  description: 'Articoli, guide e approfondimenti',
  /** The default favicon for your site which should be a path to an image in the `public/` directory. */
  favicon: '/favicon/favicon.gif',
  /** The default social card image for your site which should be a path to an image in the `public/` directory. */
  socialCard: '/images/social-card.png',
  /** Specify the default language for this site. */
  locale: {
    lang: 'it-IT',
    attrs: 'it_IT',
    // Date locale
    dateLocale: 'it-IT',
    dateOptions: {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }
  },
  /** Set a logo image to show in the homepage. */
  logo: {
    src: '/src/assets/avatar.png',
    alt: 'Logo'
  },

  titleDelimiter: '•',
  prerender: true,
  npmCDN: 'https://cdn.jsdelivr.net/npm',

  head: [],
  customCss: [],

  /** Configure the header of your site. */
  header: {
    menu: [
      { title: 'Articoli', link: '/blog' },
      { title: 'Categorie', link: '/categories' },
      { title: 'Tag', link: '/tags' },
      { title: 'Archivio', link: '/archives' },
      { title: 'Guide', link: '/docs' },
      { title: 'Link', link: '/links' },
      { title: 'Progetti', link: '/projects' },
      { title: 'Info', link: '/about' }
    ]
  },

  /** Configure the footer of your site. */
  footer: {
    year: `© ${new Date().getFullYear()}`,
    links: [
      {
        title: 'Privacy e Note Legali',
        link: '/terms',
        pos: 2
      }
    ],
    credits: true,
    social: [
      { icon: 'rss', label: 'RSS', href: '/rss.xml' }
    ]
  },

  // [Content]
  content: {
    externalLinks: {
      content: ' ↗',
      properties: { style: 'user-select:none' }
    },
    blogPageSize: 8,
    share: ['x', 'bluesky']
  }
}

export const integ: IntegrationUserConfig = {
  links: {
    logbook: [],
    applyTip: [
      { name: 'Nome', val: theme.title },
      { name: 'Descrizione', val: theme.description || '' },
      { name: 'Link', val: 'https://pages.dev' },
      { name: 'Avatar', val: '/favicon/favicon.gif' }
    ],
    cacheAvatar: false
  },
  quote: {
    server: 'https://dummyjson.com/quotes/random',
    target: `(data) => (data.quote.length > 80 ? \`\${data.quote.slice(0, 80)}...\` : data.quote || '')`
  },
  typography: {
    class: 'prose text-base',
    blockquoteStyle: 'italic',
    inlineCodeBlockStyle: 'modern'
  },
  mediumZoom: {
    enable: true,
    selector: '.prose .zoomable',
    options: {
      className: 'zoomable'
    }
  },
  waline: {
    enable: false
  },
  giscus: {
    enable: false,
    repo: '',
    repoId: '',
    category: '',
    categoryId: ''
  }
}

export const terms: CardListData = {
  title: 'Note Legali',
  list: [
    {
      title: 'Privacy Policy',
      link: '/terms/privacy-policy'
    },
    {
      title: 'Termini e Condizioni',
      link: '/terms/terms-and-conditions'
    },
    {
      title: 'Copyright',
      link: '/terms/copyright'
    },
    {
      title: 'Disclaimer',
      link: '/terms/disclaimer'
    }
  ]
}

const config = { ...theme, integ } as Config
export default config

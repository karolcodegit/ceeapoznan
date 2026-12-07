require("dotenv").config({
  path: `.env.${process.env.NODE_ENV}`,
})
// Build (production) często nie ma .env.production — doładuj development jako fallback
require("dotenv").config({
  path: `.env.development`,
  override: false,
})

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  // Jedna kanoniczna forma URL (ze /) — bez soft-duplikatów /kursy vs /kursy/
  trailingSlash: `always`,
  siteMetadata: {
    title: `CEEA Poznań – kursy anestezjologii od 1995`,
    description: `CEEA Poznań – pierwszy ośrodek CEEA w Polsce (od 1995). Kursy anestezjologii i medycyny okołooperacyjnej dla specjalistów oraz rezydentów. Certyfikowane szkolenia CME.`,
    keywords: `CEEA Poznań, pierwszy ośrodek CEEA w Polsce, kurs anestezjologii, medycyna okołooperacyjna, znieczulenie regionalne, kursy dla lekarzy, anestezjologia od 1995`,
    author: `Karol Znojkiewicz`,
    lang: `pl`,
    locale: `pl_PL`,
    // Produkcyjny siteUrl do canonical/OG/sitemap (nie localhost z .env.development)
    siteUrl: `https://ceea.org.pl`,
    twitterAccount: ``,
    ogImage: `/images/og-image.png`,
    organization: {
      name: `CEEA – Centrum Edukacji w Anestezjologii`,
      url: `https://ceea.org.pl/`,
      // Prawdziwy asset z gatsby-plugin-manifest (logo-ceea.png to soft 404)
      logo: `https://ceea.org.pl/icons/icon-512x512.png`,
    },
  },
  plugins: [
    {
      resolve: `gatsby-transformer-remark`,
      options: {},
    },
    {
      resolve: `gatsby-omni-font-loader`,
      options: {
        enableListener: true,
        preconnect: [
          `https://fonts.googleapis.com`,
          `https://fonts.gstatic.com`,
        ],
        web: [
          {
            name: `Montserrat`,
            // Bez 100 — nieużywane; 400–900 pokrywa UI (w tym font-black).
            file: `https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap`,
          },
          {
            // Tylko hero brand mark (CEEA) — nie body.
            name: `Syne`,
            file: `https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap`,
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                siteUrl
              }
            }
            allSitePage {
              nodes {
                path
                pageContext
              }
            }
          }
        `,
        excludes: [
          `/dev-404-page`,
          `/404`,
          `/404.html`,
          `/offline-plugin-app-shell-fallback`,
          `/graphql`,
          `/graphql/`,
          `/home2`,
          `/home2/`,
          `/podglad-motywow`,
          `/podglad-motywow/`,
          `/platnosc-test`,
          `/platnosc-test/`,
          `/platnosc-status`,
          `/platnosc-status/`,
          `/kontakt/wyslano`,
          `/kontakt/wyslano/`,
          `/koszyk`,
          `/koszyk/`,
          `/koszyk/**`,
          `/kursy/[...]`,
          `/kursy/[...]/`,
          `/[...]`,
          `/[...]/`,
        ],
        resolveSiteUrl: () => `https://ceea.org.pl`,
        resolvePages: ({ allSitePage: { nodes: allPages } }) => {
          const { getCourseSitemapPaths } = require("./src/utils/courseSitemap")
          const coursePaths = getCourseSitemapPaths()
          const junk = p => {
            const path = p || ""
            return (
              path.includes("[...]") ||
              path.includes("graphql") ||
              path.startsWith("/koszyk") ||
              path.startsWith("/platnosc-") ||
              path.startsWith("/home2") ||
              path.startsWith("/podglad-motywow") ||
              path.startsWith("/kontakt/wyslano") ||
              path.startsWith("/dev-404") ||
              path.includes("/szczegoly") ||
              path.includes("/rejestracja") ||
              path.includes("/formularz-wyslany") ||
              path === "/404" ||
              path === "/404.html"
            )
          }
          const fromSite = allPages
            .filter(page => !junk(page.path))
            .map(page => ({ ...page }))
          // createPages już wstawia kursy do allSitePage — extras tylko uzupełniają
          // brakujące + nadpisują priority; bez dedupe sitemap miał podwójne URL-e kursów.
          const byPath = new Map()
          for (const page of fromSite) {
            byPath.set(page.path, page)
          }
          for (const path of coursePaths) {
            // createPages trzyma też /szczegoly|/rejestracja — nie wrzucaj ich do sitemapy
            if (junk(path)) continue
            const prev = byPath.get(path) || { path }
            byPath.set(path, {
              ...prev,
              path,
              pageContext: {
                ...(prev.pageContext || {}),
                changefreq: `weekly`,
                priority: 0.8,
              },
            })
          }
          return [...byPath.values()]
        },
        serialize: ({ path, pageContext }) => {
          let priority = pageContext?.priority
          if (priority == null) {
            if (path === `/`) priority = 1.0
            else if (path === `/kursy/` || path === `/kursy`) priority = 0.9
            else if (path.startsWith(`/kursy/`)) priority = 0.8
            else if (path === `/o-nas/` || path === `/o-nas`) priority = 0.8
            else priority = 0.7
          }
          return {
            url: path,
            lastmod: pageContext?.lastmod,
            changefreq: pageContext?.changefreq || `weekly`,
            priority,
          }
        },
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: `https://ceea.org.pl`,
        sitemap: `https://ceea.org.pl/sitemap-index.xml`,
        policy: [
          {
            userAgent: `*`,
            allow: `/`,
            // Legacy z 301 w _redirects: NIE Disallow — Google ma zobaczyć redirect
            // (czyści „Blocked by robots”, zostaje poprawne „Page with redirect”).
            disallow: [
              `/*?from=xiaodiaomao.com`,
              `/*?from=www.xiaodiaomao.com`,
              `/*?from=192.168.1.19:9090`,
              `/graphql/`,
              `/platnosc-test/`,
              `/platnosc-status/`,
              `/koszyk/`,
              `/podglad-motywow/`,
              `/kursy/*/rejestracja/`,
              `/kursy/*/formularz-wyslany/`,
            ],
          },
        ],
      },
    },
    `gatsby-plugin-layout`,
    "gatsby-plugin-postcss",
    `gatsby-plugin-image`,
    `gatsby-plugin-smoothscroll`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images`,
      },
    },
    // GraphQL playground only in development — reduce production attack surface.
    ...(process.env.NODE_ENV === "production"
      ? []
      : [
          {
            resolve: "gatsby-plugin-playground",
            options: {
              disableNetlify: true,
            },
          },
        ]),
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `CEEA Poznań – kursy anestezjologii od 1995`,
        short_name: `CEEA Poznań`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#00499A`,
        display: `minimal-ui`,
        icon: `src/assets/images/Icon-logo.png`,
        crossOrigin: `use-credentials`,
      },
    },
    {
      resolve: `gatsby-plugin-google-gtag`,
      options: {
        trackingIds: [process.env.GATSBY_GA_MEASUREMENT_ID].filter(Boolean),
        gtagConfig: {
          anonymize_ip: true,
        },
        pluginConfig: {
          head: true,
          respectDNT: true,
        },
      },
    },
  ],
}

const pages = (page) => {
  return [page, `/en${page}`]
}
const { isUnpublished } = require("./src/utils/published-check")
module.exports = {
  flags: {
    FAST_DEV: true,
    PRESERVE_FILE_DOWNLOAD_CACHE: true,
    DEV_SSR: false, // can't disable this fucker
  },
  siteMetadata: {
    siteUrl: `https://magicoftravels.com`,
    title: `Magic of travels`,
    author: `@_magicoftravels`,
    config: {
      context: process.env.CONTEXT || "local",
      comments: process.env.COMMENTS_FEATURE || "disabled",
      ssrBuild: process.env.SSR_BUILD || "disabled",
    },
  },
  plugins: [
    // https://github.com/gatsbyjs/gatsby/issues/35911#issuecomment-1195569818
    {
      resolve: `gatsby-plugin-emotion`,
      options: {
        sourceMap: false,
      },
    },
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `gatsby-starter-default`,
        short_name: `starter`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#343a40`,
        display: `minimal-ui`,
        icon: `src/images/logo.png`, // This path is relative to the root of the site.
      },
    },
    {
      resolve: `gatsby-plugin-typescript`,
      options: {
        isTSX: true, // defaults to false
        allExtensions: true, // defaults to false
      },
    },
    {
      resolve: "gatsby-plugin-sitemap",
      options: {
        exclude: (pagePath) => isUnpublished(pagePath),
      },
    },
    {
      resolve: "gatsby-plugin-robots-txt",
      options: {
        policy: [
          {
            userAgent: "*",
            allow: ["/"],
            disallow: [],
          },
        ],
        sitemap: "https://magicoftravels.com/sitemap/sitemap-index.xml",
      },
    },
  ],
}

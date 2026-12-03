import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/account/",
          "/checkout/",
          "/login",
          "/signup",
          "/app",
          "/app/",
          // Font/image build assets were being crawled as pages. CSS and JS stay
          // crawlable so Google can still render the site correctly.
          "/_next/static/media/",
        ],
      },
    ],
    sitemap: "https://www.manishabelvalkar.com/sitemap.xml",
    host: "https://www.manishabelvalkar.com",
  };
}

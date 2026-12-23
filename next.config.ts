import type { NextConfig } from "next";

const config: NextConfig = {
  // The first catalog lived at /components. Its signature pieces moved here.
  async redirects() {
    return [
      {
        source: "/components/:slug(sealed-letter|ink-map)",
        destination: "/spellwork/docs/:slug",
        permanent: true,
      },
      // Early studies, kept in the repository for reference only.
      {
        source: "/spellwork/:study(index|button|controls).html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/components/:path*",
        destination: "/spellwork/docs",
        permanent: true,
      },
    ];
  },
};

export default config;

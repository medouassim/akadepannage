/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // static HTML in /out: easy to host for free (Netlify, Cloudflare Pages...)
  images: { unoptimized: true },
};
export default nextConfig;

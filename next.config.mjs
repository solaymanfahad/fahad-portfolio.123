// Image uploads from /admin go through a server action (Vercel's request limit is 4.5 MB).
export default { experimental: { serverActions: { bodySizeLimit: '4.5mb' } } };

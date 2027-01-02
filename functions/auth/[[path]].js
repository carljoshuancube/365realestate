// /auth/* -> the same sign-in relay that Vercel uses (api/auth.mjs)
import { GET } from '../../api/auth.mjs';
export const onRequest = ({ request, params }) => {
  const u = new URL(request.url); u.search = '?p=' + encodeURIComponent([].concat(params.path || []).join('/'));
  return GET(new Request(u, request));
};

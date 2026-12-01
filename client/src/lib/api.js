async function request(method, url, body) {
  const r = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await r.json().catch(() => ({}));
  return { status: r.status, data };
}

export const postEnquiry = (body) => request('POST', '/api/enquiries', body);

export const admin = {
  session: () => request('GET', '/api/admin/session'),
  login: (user, password) => request('POST', '/api/admin/login', { user, password }),
  logout: () => request('POST', '/api/admin/logout', {}),
  list: (params) => request('GET', '/api/admin/enquiries?' + new URLSearchParams(params)),
  setStatus: (id, status) => request('PATCH', `/api/admin/enquiries/${id}`, { status }),
  remove: (id) => request('DELETE', `/api/admin/enquiries/${id}`),
};

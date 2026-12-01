export class ApiError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

export function services(activityId, currentVisitor, send = globalThis.fetch) {
  const base = `/api/v1/activities/${encodeURIComponent(activityId)}`;
  async function request(path, method = 'GET', body, keepalive = false) {
    const headers = {};
    const id = currentVisitor();
    if (id) headers['X-Qico-Visitor'] = id;
    let content = body;
    if (body instanceof Blob) headers['Content-Type'] = body.type;
    else if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
      content = JSON.stringify(body);
    }
    const response = await send(`${base}/${path}`, { method, body: content, headers, keepalive, credentials: 'same-origin', cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new ApiError(data.error, response.status);
    return data;
  }
  return {
    activity: { snapshot: () => request('bootstrap') },
    identity: {
      join: (nickname, language) => request('join', 'POST', { nickname, language }),
      profile: (changes) => request('profile', 'PATCH', changes),
    },
    station: {
      change: (id, action, data, keepalive) => request(`stations/${id}/${action}`, 'POST', data, keepalive),
      demoReview: (code, decision) => request('browser-review', 'POST', { code, decision }),
      progress: (snapshot, id) => snapshot.progress[id] || { status: 'unstarted', answers: {} },
    },
    cards: { earned: (snapshot, station) => snapshot.cards.find(({ stationId }) => stationId === station) },
    growth: { level: (snapshot) => snapshot.level },
    ai: {
      suggest: (route, data) => request(`workshop/${route}/suggest`, 'POST', data),
      guide: (question, stationId) => request('guide', 'POST', { question, stationId }),
    },
    plans: { change: (route, action, data) => request(`workshop/${route}/${action}`, 'POST', data) },
    photos: {
      add: (body) => request('uploads', 'POST', body),
      remove: (id) => request(`uploads/${id}`, 'DELETE'),
    },
    works: { submit: (route, data) => request(`workshop/${route}/submit`, 'POST', data) },
    favorites: { set: (id, enabled) => request(`favorites/${id}`, 'POST', { enabled }) },
    debug: { send: (command, data) => request(`debug/${command}`, 'POST', data) },
  };
}

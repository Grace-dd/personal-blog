const userClients = new Map();
const postClients = new Map();

const registerClient = (map, key, response) => {
  const normalizedKey = String(key);
  const clients = map.get(normalizedKey) || new Set();
  clients.add(response);
  map.set(normalizedKey, clients);

  return () => {
    const nextClients = map.get(normalizedKey);
    if (!nextClients) {
      return;
    }

    nextClients.delete(response);
    if (!nextClients.size) {
      map.delete(normalizedKey);
    }
  };
};

const writeEvent = (response, event, payload) => {
  response.write(`event: ${event}\n`);
  response.write(`data: ${JSON.stringify(payload)}\n\n`);
};

const broadcastToMap = (map, key, event, payload) => {
  const clients = map.get(String(key));
  if (!clients) {
    return;
  }

  clients.forEach((response) => writeEvent(response, event, payload));
};

const sendUserEvent = (userId, event, payload) => {
  if (!userId) {
    return;
  }
  broadcastToMap(userClients, userId, event, payload);
};

const sendPostEvent = (postId, event, payload) => {
  if (!postId) {
    return;
  }
  broadcastToMap(postClients, postId, event, payload);
};

const initSSE = (response) => {
  response.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
  response.write("retry: 5000\n\n");
};

module.exports = {
  userClients,
  postClients,
  registerClient,
  sendUserEvent,
  sendPostEvent,
  initSSE
};

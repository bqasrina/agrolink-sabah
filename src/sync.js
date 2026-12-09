// Shares batches, orders and lorry across devices through Firestore.
// Without Firebase (local preview) the app keeps working on one device.
const db = window.firebase?.apps?.length ? window.firebase.firestore() : null;
const known = { batches: new Map(), orders: new Map(), meta: new Map() };
const ready = new Set();
let onError = () => {};

const rows = (state) => ({ batches: state.batches, orders: state.orders, meta: [{ ...state.lorry, id: 'lorry' }] });

function write(name, list) {
  const ids = new Set();
  for (const item of list) {
    ids.add(item.id);
    const json = JSON.stringify(item);
    if (known[name].get(item.id) === json) continue;
    known[name].set(item.id, json);
    db.collection(name).doc(item.id).set(JSON.parse(json)).catch(onError);
  }
  for (const id of [...known[name].keys()]) {
    if (ids.has(id)) continue;
    known[name].delete(id);
    db.collection(name).doc(id).delete().catch(onError);
  }
}

export function syncPush(state) {
  if (!db || ready.size < 3) return;
  for (const [name, list] of Object.entries(rows(state))) write(name, list);
}

export function startSync(state, render, fail) {
  if (!db) return;
  onError = fail;
  for (const name of Object.keys(known)) {
    db.collection(name).onSnapshot({ includeMetadataChanges: true }, (snap) => {
      if (snap.metadata.fromCache && !ready.has(name)) return;
      const list = snap.docs.map((d) => d.data())
        .sort((a, b) => (b.ts || 0) - (a.ts || 0) || a.id.localeCompare(b.id));
      const first = !ready.has(name);
      ready.add(name);
      if (first && !list.length) { syncPush(state); return; } // seed an empty database
      known[name] = new Map(list.map((x) => [x.id, JSON.stringify(x)]));
      if (name === 'meta') state.lorry = list.find((x) => x.id === 'lorry') || state.lorry;
      else state[name] = list;
      render();
    }, fail);
  }
}

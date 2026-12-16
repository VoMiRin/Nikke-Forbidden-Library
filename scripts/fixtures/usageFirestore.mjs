// Versioned in-memory double of the three Firestore REST operations used for usage.
export function fakeUsageFirestore() {
  const docs = new Map();
  let version = 0;
  async function post(operation, { documents, writes, transaction }) {
    if (operation === 'batchGet') {
      return [{ transaction: String(version) }, ...documents.toReversed().map(name =>
        docs.has(name) ? { found: { name, fields: docs.get(name) } } : { missing: name })];
    }
    if (operation === 'rollback') return {};
    if (operation !== 'commit') throw new Error('Unexpected request');
    if (transaction && transaction !== String(version)) {
      throw Object.assign(new Error('Conflict'), { status: 'ABORTED' });
    }
    version++;
    for (const { update, transform } of writes) {
      if (update) {
        docs.set(update.name, { ...docs.get(update.name), ...update.fields });
        continue;
      }
      const { document, fieldTransforms } = transform;
      const fields = docs.get(document) ?? {};
      for (const { fieldPath, increment } of fieldTransforms) {
        const value = Number(fields[fieldPath]?.integerValue ?? 0) + Number(increment.integerValue);
        fields[fieldPath] = { integerValue: String(value) };
      }
      docs.set(document, fields);
    }
    return { writeResults: writes.map(() => ({})) };
  }
  const values = () => Object.fromEntries([...docs].map(([name, fields]) =>
    [name.split('/').at(-1), Number(Object.values(fields)[0].integerValue)]));
  return { post, values };
}

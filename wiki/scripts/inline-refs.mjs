// 장면 키에 공백, 마침표, 한국어 등이 들어간다. 마지막 단어로 후보를 좁힌 뒤
// 실제 키 전체를 대조한다. 긴 키의 뒷부분과 짧은 키가 겹치면 긴 쪽을 쓴다.
export function createInlineRefs(scenes, sceneSource) {
  const endings = new Map();
  for (const id of scenes.keys()) {
    const tail = id.split(' ').at(-1);
    if (!endings.has(tail)) endings.set(tail, []);
    endings.get(tail).push(id);
  }
  for (const candidates of endings.values()) candidates.sort((a, b) => b.length - a.length);

  function references(text, locations, primary) {
    if (!/L\d/.test(text)) return;
    const ids = [...new Set(locations.map(loc => loc.scene_id))];
    const refs = [];
    let last;
    let previousEnd = 0;
    for (const match of text.matchAll(/(?<![A-Za-z_])L(\d+)(?:\s*[-~–—〜]\s*L?(\d+))?(?![\w])/g)) {
      const start = Number(match[1]);
      const end = Number(match[2] ?? match[1]);
      let from = match.index;
      const before = text.slice(0, from);
      const token = /([\w가-힣.'-]+_(?:\d+|start|endings|memory)|\d{3,})\s*[:#]?\s*$/.exec(before);
      const between = before.slice(previousEnd);
      previousEnd = match.index + match[0].length;
      let id;
      if (token) {
        const head = before.slice(0, token.index) + token[1];
        id = endings.get(token[1])?.find(key => head.endsWith(key)
          && !/[\w가-힣'-]/.test(head.slice(0, -key.length).at(-1) ?? ''));
        if (id) from = head.length - id.length;
        // 일부 유실물은 장면 이름의 끝 숫자만 쓴다.
        if (!id && /^\d+$/.test(token[1])) {
          const candidates = ids.filter(key => key.endsWith('_' + token[1]));
          if (candidates.length === 1) {
            id = candidates[0];
            from = token.index;
          }
        }
        last = id;
      } else {
        // "main_01_06에서 … (L14)"와 뒤이어 나온 "(L26)"은 같은 장면을 가리킨다.
        let latest = -1;
        for (const key of ids) {
          const at = between.lastIndexOf(key);
          if (at > latest && !/[\w-]/.test(between[at - 1] ?? '')) {
            last = key;
            latest = at;
          }
        }
        const overlaps = new Set(locations.filter(loc => loc.ranges.some(([a, b]) => a <= end && start <= b))
          .map(loc => loc.scene_id));
        const possible = ids.filter(key => scenes.get(key)?.line_count >= end);
        id = last ?? (overlaps.size === 1 ? [...overlaps][0] : possible.length === 1 ? possible[0] : primary?.());
      }
      const scene = scenes.get(id);
      if (!scene || start < 1 || end < start || end > scene.line_count) continue;
      const source = sceneSource({ scene_id: id, ranges: [[start, end]] });
      if (source) refs.push({ from, to: previousEnd, source });
    }
    return refs.length ? refs : undefined;
  }
  return references;
}

export type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K, attrs: Record<string, string> = {}, ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  el.append(...children.filter((c): c is Node | string => !!c));
  return el;
}

export const pair = (my: string, say: string, big = false) =>
  h('span', { class: big ? 'pair big' : 'pair' }, h('span', { lang: 'my' }, my), h('span', { class: 'say' }, say));

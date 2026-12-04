/** Changes an element's words in place, keeping the text node the page was rendered with. */
export function setText(element: Element | null, text: string) {
  if (!element) return;
  const node = element.firstChild;
  if (node && node.nodeType === Node.TEXT_NODE && !node.nextSibling) node.nodeValue = text;
  else element.textContent = text;
}

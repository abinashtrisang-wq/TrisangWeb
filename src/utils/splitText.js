export const splitTextPreserveHTML = (element) => {
  const walk = (node) => {
    if (node.nodeType === 3) {
      const chars = node.nodeValue.split("");
      const frag = document.createDocumentFragment();

      chars.forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block";
        frag.appendChild(span);
      });

      node.replaceWith(frag);
    } else {
      node.childNodes.forEach(walk);
    }
  };

  walk(element);
  return element.querySelectorAll("span");
};
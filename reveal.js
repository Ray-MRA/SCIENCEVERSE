(() => {
  const selector = ".reveal";
  const show = (root) => {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(selector)) root.classList.add("is-visible");
    root.querySelectorAll(selector).forEach((element) => element.classList.add("is-visible"));
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    show(document.body);
    new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(show))).observe(document.body, { childList: true, subtree: true });
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -40px 0px" });
  const observe = (root) => {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(selector)) observer.observe(root);
    root.querySelectorAll(selector).forEach((element) => observer.observe(element));
  };
  document.querySelectorAll(selector).forEach((element) => observer.observe(element));
  new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(observe))).observe(document.body, { childList: true, subtree: true });
})();

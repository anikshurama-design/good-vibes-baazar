const $ = id => document.getElementById(id);
let bag = loadBag();

function button(key, text, label, onclick, props = {}) {
  const b = el("button", { type: "button", textContent: text, onclick, ...props });
  b.dataset.id = key; b.setAttribute("aria-label", label);
  return b;
}
function setQty(id, q) { if (q > 0) bag.items[id] = q; else delete bag.items[id]; draw(); }
function stepper(x, where) {
  const q = bag.items[x.id];
  return el("div", { className: "stepper" },
    button(`${where}-less-${x.id}`, "−", "Remove one " + x.name, () => setQty(x.id, q - 1)),
    el("span", { textContent: where === "card" ? q + (q >= GVB.maxOfEach ? " in your bag (max)" : " in your bag") : q }),
    button(`${where}-more-${x.id}`, "+", "Add one more " + x.name, () => setQty(x.id, q + 1), { disabled: q >= GVB.maxOfEach }));
}
function card(x, on, foot) {
  return el("article", { className: "card" + (on ? " on" : "") },
    el("img", { src: `images/${x.id}.jpg`, alt: "", loading: "lazy", width: 252, height: 183 }),
    el("div", {}, el("h4", { textContent: x.name }), el("p", { textContent: x.about })), foot);
}
const soldOut = () => el("p", { className: "tag", textContent: "Sold out" });

function draw() {
  const focused = document.activeElement?.dataset?.id;
  bag = cleanBag(bag); saveBag(bag);
  const n = countItems(bag), done = isComplete(bag), style = GVB.styles.find(s => s.id === bag.style), total = money(subtotal(bag));

  $("goodies-list").replaceChildren(...GVB.goodies.map(x => card(x, !!bag.items[x.id],
    x.soldOut ? soldOut() : bag.items[x.id] ? stepper(x, "card")
      : button("add-" + x.id, `Add to bag · ${money(GVB.goodiePrice)}`, `Add ${x.name} to bag, ${money(GVB.goodiePrice)}`, () => setQty(x.id, 1), { className: "pick" }))));
  $("styles").replaceChildren(...GVB.styles.map(x => {
    const on = bag.style === x.id;
    if (x.soldOut) return card(x, false, soldOut());
    const b = button("style-" + x.id, on ? "✓ Chosen · Free" : "Choose this bag · Free", `Choose ${x.name}, free`, () => { bag.style = on ? null : x.id; draw(); }, { className: "pick" });
    b.setAttribute("aria-pressed", on);
    return card(x, on, b);
  }));

  $("s-count").textContent = n ? `${plural(n)} · ${total}` : "Your bag is empty";
  $("n-count").textContent = n ? `${plural(n)} · ${total}` : "Your bag is empty";
  $("n-help").textContent = done ? "Your bag is ready." : n ? "Now choose your free gift bag." : `Add your first goodie. They're ${money(GVB.goodiePrice)} each.`;
  $("n-go").hidden = !n;
  $("n-go").firstChild.textContent = done ? "Review " : "Pick bag ";

  $("s-list").replaceChildren(
    ...GVB.goodies.filter(g => bag.items[g.id]).map(g => el("div", { className: "row" }, el("span", { textContent: g.name }), stepper(g, "sum"))),
    el("div", { className: "row" }, el("span", { textContent: style ? style.name : "Gift bag: not chosen yet" }), el("b", { textContent: "Free" })));
  $("s-price").textContent = total;
  $("s-go").setAttribute("aria-disabled", !n);
  $("s-go").firstElementChild.textContent = done ? "Review bag" : n ? "Choose your free bag" : "Choose items first";

  if (focused) {
    const id = focused.replace(/^(add|(card|sum)-(less|more))-/, "");
    (document.querySelector(`[data-id="${focused}"]:not(:disabled)`) || document.querySelector(`[data-id="card-more-${id}"]:not(:disabled), [data-id="card-less-${id}"], [data-id="add-${id}"]`))?.focus({ preventScroll: true });
  }
}
const next = e => { if (isComplete(bag)) return; e.preventDefault(); $(countItems(bag) ? "styles" : "goodies-list").parentElement.scrollIntoView(); };
$("s-go").onclick = $("n-go").onclick = next;
draw();

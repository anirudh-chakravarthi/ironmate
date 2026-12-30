{
const C = window.IRONMATE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wa = t => `https://wa.me/${C.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t)}`;

$$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-sample]").forEach(e => e.hidden = !C[e.dataset.sample]);
$("[data-from]").textContent = C.rates[0].price;
$("#place").innerText = [C.address, C.hours].filter(Boolean).join("\n");
$("#map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.address);
$("#yr").textContent = new Date().getFullYear();

// Hero: the same garments ride both halves; crumpled before the machine, pressed after it.
const line = ["formal", "trousers", "sari", "tshirt", "shirt"];
const ride = end => line.map((g, i) => `<div class="item" style="--i:${i}"><img src="assets/${g}${end}.webp" alt=""></div>`).join("");
$("#in").innerHTML = ride("-crumpled");
$("#out").innerHTML = ride("");
$("#pause").onclick = e => {
  const on = $("#stage").classList.toggle("still");
  e.target.textContent = on ? "Play" : "Pause";
  e.target.setAttribute("aria-pressed", on);
};

$("#offerList").innerHTML = C.offers.map(o => `<li><b>${esc(o.big)}</b><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></li>`).join("");

const qty = Object.fromEntries(C.rates.map(r => [r.id, r.start || 0]));
$("#rateList").innerHTML = C.rates.map(r => `<li>
  <div class="pic">${r.img.map(i => `<img src="assets/${i}.webp" alt="">`).join("")}</div>
  <div><h3>${esc(r.name)}</h3><p>${esc(r.note)}</p></div>
  <span class="price">₹${r.price}</span>
  <div class="step"><button type="button" data-id="${r.id}" data-d="-1" aria-label="Remove one: ${esc(r.name)}">−</button><output id="q-${r.id}"></output><button type="button" data-id="${r.id}" data-d="1" aria-label="Add one: ${esc(r.name)}">+</button></div></li>`).join("");
const draw = () => {
  const picked = C.rates.filter(r => qty[r.id]);
  const sum = picked.reduce((t, r) => t + r.price * qty[r.id], 0);
  C.rates.forEach(r => $("#q-" + r.id).textContent = qty[r.id]);
  $("#count").textContent = picked.length ? picked.map(r => `${qty[r.id]} × ${r.name}`).join(", ") : "Nothing added yet";
  $("#sum").textContent = "₹" + sum;
  $("#send").href = wa(picked.length
    ? `Hi Ironmate, please press:\n${picked.map(r => `${qty[r.id]} x ${r.name} = ₹${r.price * qty[r.id]}`).join("\n")}\nEstimate: ₹${sum}`
    : "Hi Ironmate, I want to get my clothes pressed.");
};
$("#rateList").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  qty[b.dataset.id] = Math.max(0, qty[b.dataset.id] + +b.dataset.d); draw();
};
draw();
}

const B = "فينو / شامي / بلدي",
  R = "مع أرز وسلطة وطحينة وعيش",
  S = "مع سلطة وطحينة وعيش";
const weights = (n, a, b, c) => [
  [`كيلو ${n}`, a],
  [`نصف كيلو ${n}`, b],
  [`ربع كيلو ${n}`, c],
];
// [الاسم, السعر, الوصف]
const DATA = {
  المشويات: [
    ...weights("كباب ضاني", 900, 450, 225),
    ...weights("لحمة ستيك", 850, 425, 215),
    ...weights("كفتة", 650, 325, 165),
    ...weights("سجق", 550, 275, 140),
    ...weights("طرب", 600, 300, 150),
    ["فرخة ع الفحم", 300],
    ["نصف فرخة ع الفحم", 150],
    ["ربع فرخة ع الفحم", 75],
  ],
  الصواني: [
    [
      "صينية الصحاب",
      550,
      "ربع كفتة، ربع ممبار، ربع سجق، نصف فرخة، 2 حواوشي، أرز بسمتي، 2 سمبوسة، سلطة، طحينة، عيش",
    ],
    [
      "صينية العيلة",
      1150,
      "نصف كفتة، فرخة ع الفحم، نصف طرب، نصف سجق، ربع ممبار، 2 حواوشي، أرز بسمتي، 4 سمبوسة، سلطة، طحينة، عيش",
    ],
  ],
  الطواجن: [
    ["ملوخية", 40],
    ["خضار اليوم سادة", 50],
    ["خضار اليوم باللحمة", 190],
    ["عكاوي بالبصل", 250],
    ["عكاوي ورق العنب", 300],
    ["كوارع ورق العنب", 200],
    ["لحمة بالبصل", 220],
    ["بامية سادة", 50],
    ["بامية باللحمة", 190],
    ["كوارع سادة", 160],
  ].map(([n, p]) => ["طاجن " + n, p]),
  الوجبات: [
    ["وجبة ربع فرخة ورك", 100, R],
    ["وجبة ربع فرخة صدر", 110, R],
    ["وجبة ربع شيش", 150, R],
    ["وجبة مشكل باللية", 180, "كبدة، سجق، كفتة داود باشا"],
    ["وجبة كفتة", 120, R],
    ["طلب كبدة", 120, S],
    ["طلب سجق", 110, S],
  ],
  السندوتشات: [
    ["كبدة إسكندراني", 50, B],
    ["كبدة", 40, B],
    ["سجق", 45, B],
    ["سجق مشوي", 60, B],
    ["كفتة لحمة", 40, B],
    ["كفتة فراخ", 40, B],
    ["طرب", 60, "شامي / بلدي"],
    ["مشكل باللية", 55, B],
    ["حواوشي لحمة", 40],
    ["حواوشي لحمة بالجبنة", 50],
    ["شيش فراخ", 45, B],
    ["شاورما لحمة مصري", 60],
    ["بطاطس", 25, "فينو"],
  ],
  المقبلات: [
    ["محشي ورق عنب", 60],
    ["حمام محشي بالأرز", 175],
    ["ربع ممبار محشي", 110],
    ["قطعة سمبوسة جبنة", 15],
    ["بطاطس بوم فريت", 25],
  ],
  "الأرز والمكرونة": [
    ["طبق أرز بسمتي", 40],
    ["طبق أرز بالشعرية", 30],
    ["مكرونة بالكبدة", 70],
    ["مكرونة بالسجق", 70],
    ["مكرونة بشاميل", 70],
    ["مكرونة داود باشا", 70],
  ],
  "الشوربة والسلطات": [
    ["شوربة لسان عصفور", 25],
    ["شوربة كوارع", 80],
    ["سلطة خضراء", 10],
    ["طحينة دبس رمان", 30],
    ["طحينة", 15],
    ["بابا غنوج", 15],
    ["سلطة جبنة", 15],
  ],
  الحلويات: [
    ["أرز بلبن فرن", 20],
    ["أرز بلبن سادة", 18],
    ["أرز بلبن مكسرات", 30],
    ["كريم كراميل", 30],
    ["مولتن كيك", 60],
    ["كب كيك", 25],
  ],
  المشروبات: [
    ["مياه غازية", 20, "بيبسي، سفن أب، ميرندا"],
    ["مياه صغيرة", 10],
    ["زجاجة رايب", 25],
    ["زجاجة زبادو", 25],
  ],
};
const items = Object.entries(DATA).flatMap(([cat, l]) =>
  l.map(([name, price, info = ""]) => ({
    id: cat + ":" + name,
    cat,
    name,
    price,
    info,
    breads: info.includes(" / ") ? info.split(" / ") : null,
  })),
);
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const norm = (s) =>
  s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
const load = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
let cart = load("qrshm-cart") || {},
  active = "الكل",
  lastOrder = load("qrshm-last");
const chosen = () =>
  items.filter((x) => cart[x.id]).map((x) => ({ ...x, ...cart[x.id] }));
const sum = (l) => l.reduce((t, x) => t + x.q * x.price, 0);

function render() {
  const q = norm($("search").value);
  $("menu").innerHTML =
    Object.keys(DATA)
      .map((cat) => {
        if (active !== "الكل" && active !== cat) return "";
        const rows = items.filter(
          (x) => x.cat === cat && norm(x.name + " " + cat).includes(q),
        );
        return rows.length
          ? `<section><h2>${cat}</h2>${rows.map((x) => `<div class="item"><span>${x.name}<small>${x.info}</small></span><b>${x.price} ج</b><button class="add ${cart[x.id] ? "on" : ""}" data-id="${x.id}" aria-label="أضف ${x.name}">${cart[x.id]?.q || "+"}</button></div>`).join("")}</section>`
          : "";
      })
      .join("") || "<p>مفيش صنف بالاسم ده، جرّب كلمة تانية.</p>";
  const l = chosen(),
    n = l.reduce((t, x) => t + x.q, 0);
  $("count").textContent = n || "";
  $("lines").innerHTML =
    l
      .map(
        (x) =>
          `<li><span>${x.name}<small>${x.cat}</small>${x.breads ? `<select data-bread="${x.id}" aria-label="نوع العيش">${x.breads.map((b) => `<option ${b === x.bread ? "selected" : ""}>${b}</option>`).join("")}</select>` : ""}</span><button data-id="${x.id}" data-d="-1" aria-label="قلل">−</button><span>${x.q}</span><button data-id="${x.id}" data-d="1" aria-label="زود">+</button></li>`,
      )
      .join("") || "<li>سلتك فاضية لسه. اختار من المنيو ودوس على +</li>";
  $("total").textContent = n ? `الإجمالي: ${sum(l)} جنيه (من غير التوصيل)` : "";
  $("go").hidden = !n;
  $("last").hidden = !!n || !lastOrder;
}
function change(id, d) {
  const x = items.find((i) => i.id === id);
  if (!x) return;
  const c = cart[id] || { q: 0, bread: x.breads?.[0] };
  c.q += d;
  if (c.q > 0) cart[id] = c;
  else delete cart[id];
  save("qrshm-cart", cart);
  render();
}
function receipt(o) {
  const line = (l) =>
    `${l.q} × ${l.name}${l.bread ? ` (${l.bread})` : ""} - ${l.cat}`;
  const msg = [
    `أوردر رقم ${o.id}`,
    ...o.lines.map(line),
    `الإجمالي: ${o.total} جنيه (من غير التوصيل)`,
    `الاسم: ${o.name}`,
    `الموبايل: ${o.phone}`,
    `الاستلام: ${o.type}`,
    o.address && `العنوان: ${o.address}`,
    o.notes && `ملاحظات: ${o.notes}`,
  ]
    .filter(Boolean)
    .join("\n");
  $("receipt").innerHTML =
    `<h2>إيصال طلبك</h2><p class="num">${o.id}</p><p>${o.date}</p>${o.lines.map((l) => `<div class="row"><span>${esc(line(l))}</span><b>${l.q * l.price} ج</b></div>`).join("")}
  <div class="row"><b>الإجمالي</b><b>${o.total} ج</b></div><p><small>مصاريف التوصيل مش محسوبة.</small></p><p>${[o.name, o.phone, o.type, o.address, o.notes].filter(Boolean).map(esc).join("<br>")}</p>
  <p><b>فاضل خطوة: ابعت الطلب على واتساب عشان يوصل للمطعم.</b></p>
  <a class="btn" target="_blank" rel="noopener" href="https://wa.me/201033842429?text=${encodeURIComponent(msg)}">ابعت على واتساب</a>
  <button class="btn line" onclick="print()">اطبع أو احفظ</button><button class="btn line" data-close>إغلاق</button>`;
  $("receipt").showModal();
}
const cats = ["الكل", ...Object.keys(DATA)];
$("tabs").innerHTML = cats
  .map((c, i) => `<button aria-pressed="${!i}">${c}</button>`)
  .join("");
$("cats").innerHTML = [
  ["grill", "المشويات"],
  ["tagen", "الطواجن"],
  ["mombar", "المقبلات"],
  ["tray", "الصواني"],
]
  .map(
    ([p, c]) =>
      `<button data-cat="${c}"><img src="images/${p}.png" alt="">${c}</button>`,
  )
  .join("");
function pick(c) {
  active = c;
  [...$("tabs").children].forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === c),
  );
  render();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.id) {
    change(b.dataset.id, +(b.dataset.d || 1));
    if (!b.dataset.d)
      $("basket").animate(
        [{ transform: "scale(1.25)" }, { transform: "scale(1)" }],
        300,
      );
  } else if (b.dataset.cat) {
    pick(b.dataset.cat);
    $("menu").scrollIntoView();
  } else if (b.parentElement === $("tabs")) pick(b.textContent);
  else if ("close" in b.dataset) b.closest("dialog").close();
  else if (b.id === "basket") $("cart").showModal();
  else if (b.id === "go") {
    $("cart").close();
    $("checkout").showModal();
  } else if (b.id === "last") {
    $("cart").close();
    receipt(lastOrder);
  }
});
$("lines").onchange = (e) => {
  const id = e.target.dataset.bread;
  if (id) {
    cart[id].bread = e.target.value;
    save("qrshm-cart", cart);
  }
};
$("search").oninput = render;
const form = $("form"),
  F = form.elements;
F.type.onchange = () => {
  const d = F.type.value === "توصيل";
  $("addr").hidden = !d;
  F.address.required = d;
};
F.phone.oninput = () => F.phone.setCustomValidity("");
form.onsubmit = (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const phone = f.phone
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/\s/g, "");
  if (!/^01[0125]\d{8}$/.test(phone)) {
    F.phone.setCustomValidity("اكتب رقم موبايل صحيح من 11 رقم");
    form.reportValidity();
    return;
  }
  const lines = chosen();
  if (!lines.length) return;
  const now = new Date();
  lastOrder = {
    ...f,
    phone,
    address: f.type === "توصيل" ? f.address : "",
    lines,
    total: sum(lines),
    date: now.toLocaleString("ar-EG"),
    id: `QR-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 5)}`.toUpperCase(),
  };
  save("qrshm-last", lastOrder);
  cart = {};
  save("qrshm-cart", cart);
  form.reset();
  F.type.onchange();
  render();
  $("checkout").close();
  receipt(lastOrder);
};
render();

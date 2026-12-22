// ربط فورم الأوردر بـ n8n
const ORDER_URL = "https://hady1.app.n8n.cloud/webhook/laith-order";

document.head.insertAdjacentHTML("beforeend", `<style>
#toast{position:fixed;inset:14px 14px auto;margin:0 auto;max-width:420px;width:auto;height:fit-content;border:0;border-radius:12px;padding:13px 18px;color:#fff;font-weight:700;text-align:center;box-shadow:0 8px 24px #0006}
#toast.ok{background:#177a3e}#toast.bad{background:#b3161d}
#done{text-align:center}#done h2{font-size:1.7rem}
</style>`);
document.body.insertAdjacentHTML("beforeend", '<div id="toast" popover="manual" role="alert"></div><dialog id="done"></dialog>');

let toastTimer;
function toast(text, ok) {
  const t = $("toast");
  clearTimeout(toastTimer);
  if (t.matches(":popover-open")) t.hidePopover();
  t.textContent = text;
  t.className = ok ? "ok" : "bad";
  t.showPopover(); // يظهر فوق أي نافذة مفتوحة
  toastTimer = setTimeout(() => t.hidePopover(), 4500);
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const phone = f.phone.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\s/g, "");
  if (!/^01[0125]\d{8}$/.test(phone)) {
    F.phone.setCustomValidity("اكتب رقم موبايل صحيح من 11 رقم");
    form.reportValidity();
    return;
  }
  const lines = chosen();
  if (!lines.length) return;

  const delivery = f.type === "توصيل";
  const body = {
    name: f.name.trim(),
    phone,
    delivery_method: delivery ? "delivery" : "pickup",
    address: delivery ? f.address.trim() : "استلام من المطعم",
  };
  if (f.notes.trim()) body.notes = f.notes.trim();

  const button = form.querySelector(".btn");
  button.disabled = true;
  button.textContent = "جاري إرسال الطلب…";
  try {
    const res = await fetch(ORDER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20000),
    });
    const data = await res.json();
    if (!res.ok || data.success !== true) {
      const errors = [data.errors].flat().filter((x) => typeof x === "string" && x && !x.includes("[object"));
      toast([data.message || "لم يتم تسجيل الأوردر، حاول مجددا", ...errors].join(" - "), false);
      return;
    }
    const now = new Date();
    lastOrder = {
      ...f, phone, address: delivery ? f.address : "", lines, total: sum(lines),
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
    $("done").innerHTML = `<h2>تم تسجيل الأوردر ✅</h2>
      <p>هيتواصل معاك المطعم في أقرب وقت ممكن.</p>
      <p><b>نورتنا يا ${esc(body.name)}! الفحم والع ومستنيك تاني 🔥</b></p>
      <button class="btn" data-close>رجوع للمنيو</button>
      <button class="btn line" id="show">اعرض الإيصال بالأصناف</button>`;
    $("done").showModal();
    $("show").onclick = () => { $("done").close(); receipt(lastOrder); };
    toast(data.message || "تم استلام الطلب بنجاح", true);
  } catch {
    // انقطاع نت أو رد غير مفهوم: نسيب السلة والبيانات زي ما هي
    toast("ما قدرناش نتأكد إن الطلب وصل. كلّم المطعم على 01033842429 قبل ما تبعت تاني.", false);
  } finally {
    button.disabled = false;
    button.textContent = "تأكيد البيانات";
  }
};

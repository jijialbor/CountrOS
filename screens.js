/* The small app screens on the page. They are drawn, not photographed, so they stay sharp and can move.
   They follow the real CountrPOS, CountrKIOSK and Back Office. */
window.Screens = (() => {
  const peso = n => '₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const icon = d => `<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
  const I = {
    order: icon('<path d="M4 20h16v-5H4zM6 15l2-8h8l2 8M10 4h4v3h-4z"/>'),
    pay: icon('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>'),
    table: icon('<path d="M3 8h18M5 8l-1 11M19 8l1 11M7 13h10"/>'),
    cook: icon('<path d="M4 11h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 12h4M8 7V4M12 7V4"/>'),
    serve: icon('<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7"/>'),
    chart: icon('<path d="M4 17l5-6 4 3 7-8"/>'),
    sales: icon('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>'),
    cloud: icon('<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.500 1A3.500 3.500 0 0 1 17 18z"/>'),
    lock: icon('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    card: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>'),
    wallet: icon('<path d="M4 7h15v12H4zM4 7l11-3v3M15 13h4"/>'),
    qr: icon('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>'),
    grid: icon('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'),
    cup: icon('<path d="M5 9h12v5a6 6 0 0 1-12 0zM17 10h2a2 2 0 0 1 0 5h-2M9 3v3M13 3v3"/>'),
    box: icon('<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>'),
    people: icon('<circle cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.500 3.500 0 0 1 0 6M18 14a6 6 0 0 1 3 6"/>'),
    gear: icon('<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>')
  };
  // Food seen from above
  const food = {
    latte: '<circle cx="50" cy="50" r="42" fill="#fff"/><circle cx="50" cy="50" r="42" fill="none" stroke="#d5dfdf" stroke-width="2"/><circle cx="50" cy="50" r="28" fill="#fff" stroke="#c3d0d0" stroke-width="2"/><circle cx="50" cy="50" r="24" fill="#a8683c"/><path d="M50 67C34 56 34 40 43 38c4-1 6 2 7 5 1-3 3-6 7-5 9 2 9 18-7 29z" fill="#f6e3c8"/><path d="M50 60c-7-5-8-12-4-13 2 0 3 2 4 4 1-2 2-4 4-4 4 1 3 8-4 13z" fill="#b97a4b"/><rect x="77" y="45" width="18" height="10" rx="5" fill="#fff" stroke="#c3d0d0" stroke-width="2"/>',
    bun: '<circle cx="50" cy="50" r="42" fill="#fff" stroke="#d5dfdf" stroke-width="2"/><circle cx="50" cy="50" r="30" fill="#e3a34f"/><path d="M50 50c4-5 10 0 7 7-4 8-17 6-18-5-1-14 16-20 25-10 11 13 1 32-15 32" fill="none" stroke="#f8d995" stroke-width="7" stroke-linecap="round"/><g fill="#fff3cf"><rect x="36" y="38" width="7" height="3" rx="1" transform="rotate(30 38 38)"/><rect x="56" y="34" width="7" height="3" rx="1"/><rect x="48" y="52" width="7" height="3" rx="1" transform="rotate(-30 50 52)"/><rect x="62" y="56" width="7" height="3" rx="1" transform="rotate(60 64 56)"/></g>',
    adobo: '<circle cx="50" cy="50" r="42" fill="#395b64"/><circle cx="50" cy="50" r="35" fill="#fdfcf6"/><path d="M50 15a35 35 0 0 1 24 60C58 72 46 40 50 15z" fill="#7a3f20"/><ellipse cx="66" cy="36" rx="11" ry="8" fill="#a55c2c" transform="rotate(35 66 36)"/><ellipse cx="70" cy="56" rx="10" ry="8" fill="#93491f"/><ellipse cx="59" cy="50" rx="6" ry="5" fill="#b86c38"/><circle cx="34" cy="60" r="10" fill="#fff" stroke="#efe9d5"/><circle cx="34" cy="60" r="5" fill="#ffae1a"/><path d="M28 34l9 4M27 41l8 1" stroke="#5a9a5e" stroke-width="3" stroke-linecap="round"/>',
    tea: '<circle cx="50" cy="50" r="42" fill="#e7f6f2"/><circle cx="50" cy="50" r="31" fill="#fff" stroke="#c3d0d0" stroke-width="2"/><circle cx="50" cy="50" r="27" fill="#c9742b"/><g fill="#f3c48a" opacity=".8"><rect x="35" y="34" width="14" height="14" rx="3" transform="rotate(-14 42 41)"/><rect x="50" y="48" width="14" height="14" rx="3" transform="rotate(20 57 55)"/></g><circle cx="60" cy="38" r="9" fill="#ffe27a" stroke="#f7c531" stroke-width="2"/><path d="M60 30v16M52 38h16" stroke="#f7c531"/>'
  };
  const pic = f => `<svg viewBox="0 0 100 100">${food[f]}</svg>`;
  const menu = [['Café Latte', 120, 'latte'], ['Ensaymada', 65, 'bun'], ['Chicken Adobo Rice', 185, 'adobo'], ['Iced Tea', 75, 'tea']];

  const rail = on => `<div class="rail"><img src="assets/countros-icon.svg" alt="">${['order', 'pay', 'table', 'cook', 'serve', 'chart', 'sales'].map(k => `<i class="${k === on ? 'on' : ''}">${I[k]}</i>`).join('')}<i class="end net">${I.cloud}</i><i>${I.lock}</i></div>`;
  const pos = (on, body) => `<div class="ui p">${rail(on)}<div class="page">${body}</div></div>`;
  const line = (n, note, q, c) => `<div class="ln"><span><b>${n}</b>${note ? `<small>${note}</small>` : ''}</span><span class="q">${q}</span><b>${peso(c)}</b></div>`;

  const tiles = [...menu, ['Spanish Latte', 135], ['Bottled Water', 25], ['Cappuccino', 120], ['Cheese Pandesal', 45], ['Americano', 95]];
  const sell = () => pos('order', `<div class="sell"><div><div class="find">Search or scan</div><div class="tabs"><b>All</b><span>Favorites</span><span>Drinks</span><span>Food</span></div>
    <div class="tiles">${tiles.map(([n, p], i) => `<div class="tile ${/Latte|Tea|Water|cino|cano/.test(n) ? 'drink' : ''}" data-t="${i}"><b>${n}</b><small>${peso(p)}</small></div>`).join('')}</div></div>
    <div class="cart"><h6>Order</h6><div class="lines"></div><div class="paybtn">Pay <span>₱0.00</span></div></div></div>`);

  const K = {
    welcome: () => `<div class="ui k welcome"><strong data-shop>Kape Aurora</strong><p>Welcome! Order here.</p><div class="plate">${pic('latte')}</div><span class="make">MAKE ORDER</span></div>`,
    menu: () => `<div class="ui k menu"><div class="side"><i class="on">${I.grid}</i><i>${I.cup}</i><i>${I.serve}</i></div><div class="list"><h6>Our menu</h6>${menu.map(([n, p, f]) => `<div class="item"><span class="ph">${pic(f)}</span><span><b>${n}</b><em>${peso(p)}</em></span><u>Add to Cart</u></div>`).join('')}</div><div class="bar"><span>₱280.00</span><b>Order</b></div></div>`,
    review: () => `<div class="ui k review"><h6>Thank you, Mara!</h6><small>Please pay at the cashier</small>
      <div class="rv"><span class="ph">${pic('latte')}</span><span><b>Café Latte</b><small>Large, less sweet</small></span><b>₱150.00</b></div>
      <div class="rv"><span class="ph">${pic('bun')}</span><span><b>Ensaymada</b><small>2 pieces</small></span><b>₱130.00</b></div>
      <div class="num"><small>Your order number</small><strong>K012</strong></div>
      <div class="tot"><b>Total</b><b>₱280.00</b></div><div class="go">Done</div></div>`
  };

  const pay = () => pos('pay', `<h5>Payments</h5><div class="dialog"><h6>To pay: ₱280.00 <small>K012, Mara</small></h6><div class="ways"><span>${I.pay}Cash</span><span>${I.card}Card</span><span class="on">${I.wallet}E-wallet</span><span>${I.qr}QR Ph</span></div>
    ${line('Café Latte', 'Large, less sweet', 1, 150)}${line('Ensaymada', '', 2, 130)}<div class="paybtn">Payment received</div></div>`);
  const ticket = (no, state, items, foot) => `<div class="ticket"><header><b>${no}</b><span>${state}</span><span class="paid">Paid</span></header>${items.map((t, i) => `<p class="${t[1] ? 'done' : ''}" style="--i:${i}"><i></i>${t[0]}</p>`).join('')}<div class="${foot[1] ? 'paybtn' : 'wait'}">${foot[0]}</div></div>`;
  const preparing = () => pos('cook', `<h5>Preparing</h5><div class="tickets">${ticket('K012', 'Preparing', [['1 × Café Latte, Large', 1], ['2 × Ensaymada', 1]], ['Done', 1])}${ticket('P031', 'Preparing', [['1 × Chicken Adobo Rice', 1], ['1 × Iced Tea', 0]], ['1 of 2 ready', 0])}</div>`);
  const dispatch = () => pos('serve', `<h5>Dispatch</h5><div class="tickets">${ticket('K012', 'Ready', [['1 × Café Latte, Large', 1], ['2 × Ensaymada', 1]], ['Served', 1])}<div class="call"><small>On the kiosk</small><p>Ready to collect</p><strong>K012</strong></div></div>`);

  // One week, used by both dashboards. Every figure shown is worked out from these.
  const week = [['Mon', 9120], ['Tue', 9540], ['Wed', 11230], ['Thu', 10890], ['Fri', 14360], ['Sat', 16240], ['Sun', 13120]];
  const total = week.reduce((a, d) => a + d[1], 0), top = Math.max(...week.map(d => d[1])), count = 412;
  const bars = () => `<div class="bars">${week.map(([d, v], i) => `<div class="${v === top ? 'top' : ''}" style="--h:${v / top};--i:${i}"><small>₱${v.toLocaleString('en-PH')}</small><i></i><span>${d}</span></div>`).join('')}</div>`;
  const heads = () => `<div class="heads"><div class="hot"><b data-count="${total}" data-peso>${peso(total)}</b><small>Net sales, this week</small></div><div><b data-count="${count}">${count}</b><small>Transactions</small></div><div><b>${peso(total / count)}</b><small>Average sale</small></div></div>`;
  const share = [['Cash', .53], ['E-wallet', .3], ['Card', .17]];
  const office = () => `<div class="ui b"><aside><img src="assets/countros.svg" alt="">${[['Dashboard', 'grid'], ['Products', 'sales'], ['Inventory', 'box'], ['Reports', 'chart'], ['Employees', 'people'], ['Settings', 'gear']].map(([n, i], x) => `<span class="${x ? '' : 'on'}">${I[i]}${n}</span>`).join('')}</aside>
    <div class="page"><h5>Dashboard</h5>${heads()}<div class="two"><div class="box"><h6>Net sales by day</h6>${bars()}</div><div class="box pays"><h6>Payments received</h6>${share.map(([n, s]) => `<p><span>${n}</span><span>${peso(total * s)}</span><i style="--w:${s / .53}"></i></p>`).join('')}</div></div></div></div>`;

  const offline = () => pos('sales', `<h5>Sales on this tablet <span class="cloud">Online</span></h5><div class="log"></div>`);

  return { peso, tiles, all: { 'hero-pos': sell, 'hero-kiosk': K.menu, 'kiosk-review': K.review, 'kiosk-welcome': K.welcome, 'kiosk-menu': K.menu, pay, preparing, dispatch, dash: office, office, offline } };
})();

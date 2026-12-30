/**
 * 발주톡 (BaljuTalk) — 5개 핵심 화면 인터랙티브 MVP 프로토타입
 * LocalStorage 영속 저장 · 한국어 카톡 주문 자연어 파서 · 거래처별 특단가 · 미수금 장부 · 홈택스 CSV 내보내기
 */

const STORAGE_KEY = "baljutalk_mvp_state_v1";

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function createSeedState() {
  const today = todayStr();
  return {
    supplier: {
      name: "(주)신선푸드 유통",
      bizNumber: "214-88-19204",
      ceo: "김민수",
      phone: "02-554-8291",
      bankAccount: "기업은행 010-2938-4821-01 (예금주: (주)신선푸드 유통)",
    },
    clients: [
      {
        id: "cli-1",
        name: "강남 맛있는 분식",
        contact: "박지영 사장님",
        phone: "010-4821-9012",
        slug: "gangnam-bunsik",
        openingBalance: 840000,
      },
      {
        id: "cli-2",
        name: "홍대 불타는 떡볶이",
        contact: "최동훈 대표",
        phone: "010-7734-2190",
        slug: "hongdae-tteok",
        openingBalance: 1250000,
      },
      {
        id: "cli-3",
        name: "서초 명가 국밥",
        contact: "이순자 사장님",
        phone: "010-3312-6504",
        slug: "seocho-gukbap",
        openingBalance: 420000,
      },
      {
        id: "cli-4",
        name: "판교 샐러드랩 (3호점)",
        contact: "정하늘 점장",
        phone: "010-9120-4481",
        slug: "pangyo-salad",
        openingBalance: 0,
      },
    ],
    products: [
      { id: "p-1", name: "양파(국내산 15kg)", unit: "망", defaultPrice: 12500, taxType: "tax_free", aliases: ["양파", "양파망"] },
      { id: "p-2", name: "대파(1단/특)", unit: "단", defaultPrice: 4500, taxType: "tax_free", aliases: ["대파", "파"] },
      { id: "p-3", name: "특란 계란(30구)", unit: "판", defaultPrice: 7800, taxType: "tax_free", aliases: ["계란", "달걀", "특란"] },
      { id: "p-4", name: "국내산 깐마늘(1kg)", unit: "봉", defaultPrice: 11000, taxType: "tax_free", aliases: ["깐마늘", "마늘"] },
      { id: "p-5", name: "로메인 상추(2kg)", unit: "박스", defaultPrice: 18500, taxType: "tax_free", aliases: ["로메인", "상추", "샐러드"] },
      { id: "p-6", name: "식용유(대두유 18L)", unit: "말", defaultPrice: 44000, taxType: "taxable", aliases: ["식용유", "기름", "대두유"] },
      { id: "p-7", name: "고춧가루(국산 1kg)", unit: "봉", defaultPrice: 28000, taxType: "tax_free", aliases: ["고춧가루", "고추가루"] },
      { id: "p-8", name: "떡볶이 밀떡(5kg)", unit: "박스", defaultPrice: 15000, taxType: "taxable", aliases: ["밀떡", "떡볶이떡", "떡"] },
      { id: "p-9", name: "돈사골(냉동 10kg)", unit: "박스", defaultPrice: 38000, taxType: "tax_free", aliases: ["돈사골", "사골", "사골뼈"] },
      { id: "p-10", name: "업소용 진간장(15L)", unit: "말", defaultPrice: 26000, taxType: "taxable", aliases: ["진간장", "간장"] },
    ],
    // 거래처별 특단가: clientPrices[clientId][productId] = customPrice
    clientPrices: {
      "cli-1": { "p-1": 11500, "p-6": 42000, "p-8": 14000 },
      "cli-2": { "p-2": 4200, "p-3": 7400, "p-8": 13500 },
      "cli-3": { "p-9": 36000, "p-2": 4300 },
      "cli-4": { "p-5": 17500 },
    },
    statements: [
      {
        id: "st-seed-1",
        statementNo: `ST-${today.replaceAll("-", "")}-001`,
        issueDate: today,
        clientId: "cli-1",
        source: "ai_kakao",
        note: "새벽 6시 전 주방 뒷문 앞 적재",
        items: [
          { productId: "p-1", name: "양파(국내산 15kg)", unit: "망", quantity: 3, unitPrice: 11500, taxType: "tax_free" },
          { productId: "p-6", name: "식용유(대두유 18L)", unit: "말", quantity: 2, unitPrice: 42000, taxType: "taxable" },
          { productId: "p-8", name: "떡볶이 밀떡(5kg)", unit: "박스", quantity: 4, unitPrice: 14000, taxType: "taxable" },
        ],
      },
      {
        id: "st-seed-2",
        statementNo: `ST-${today.replaceAll("-", "")}-002`,
        issueDate: today,
        clientId: "cli-3",
        source: "web_order",
        note: "오전 7시 배송 완료",
        items: [
          { productId: "p-9", name: "돈사골(냉동 10kg)", unit: "박스", quantity: 5, unitPrice: 36000, taxType: "tax_free" },
          { productId: "p-2", name: "대파(1단/특)", unit: "단", quantity: 10, unitPrice: 4300, taxType: "tax_free" },
        ],
      },
    ],
    payments: [
      {
        id: "pay-seed-1",
        clientId: "cli-1",
        paidDate: today,
        amount: 500000,
        method: "계좌이체",
        memo: "전월 미수금 일부 입금",
      },
      {
        id: "pay-seed-2",
        clientId: "cli-2",
        paidDate: today,
        amount: 700000,
        method: "계좌이체",
        memo: "홍대점 월중 정산",
      },
    ],
  };
}

let state = loadState();
let draftItems = [];
let activePreviewStatementNo = "DRAFT (미발행)";
let aiParsedResult = null;
let mobileCart = {}; // { productId: qty }

const KAKAO_PRESETS = [
  {
    clientId: "cli-1",
    text: `사장님 안녕하세요 강남 분식입니다!
내일 새벽 배송 부탁드려요
양파 2망, 대파 4단, 식용유 1말, 밀떡 3박스, 계란 2판 주세요
뒷문 앞에 놔주시면 됩니다~`,
  },
  {
    clientId: "cli-2",
    text: `홍대 불타는 떡볶이 발주합니다
밀떡 다섯박스
대파 세단
계란 두판
진간장 하나
고춧가루 두봉 보내주세요!`,
  },
  {
    clientId: "cli-3",
    text: `서초 명가 국밥입니다
내일 돈사골 3박스, 대파 5단, 깐마늘 2봉 부탁해요
아 그리고 일회용 수저 1박스도 있으면 같이 주세요`,
  },
];

const TAB_META = {
  statement: {
    title: "무료 웹 거래명세서 발급",
    subtitle: "로그인 없이 10초 발급 · 과세/면세 자동 계산 · PDF 인쇄 및 카톡 공유",
  },
  "ai-parser": {
    title: "AI 카톡·문자 주문 3초 변환기",
    subtitle: "식당이 앱을 안 깔아도 카톡 주문 복붙 한 번으로 단가 매칭 + 명세서 자동 발행",
  },
  "mobile-order": {
    title: "앱 없는 거래처 전용 모바일 발주",
    subtitle: "카톡 링크 원터치로 거래처가 자기 특단가를 보고 10초 만에 직접 발주",
  },
  pricing: {
    title: "품목 · 거래처별 특단가 관리",
    subtitle: "거래처마다 다른 공급 단가를 한 번 저장해 두면 모든 주문과 명세서에 자동 적용",
  },
  ledger: {
    title: "거래처별 미수금 장부 · 월 마감",
    subtitle: "전월이월 + 당월출고 − 당월입금 실시간 자동 계산 및 홈택스 마감 CSV 출력",
  },
};

// ==================== Storage & Helpers ====================
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load localStorage state:", e);
  }
  return createSeedState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
}

function fmt(num) {
  return Math.round(num || 0).toLocaleString("ko-KR");
}

function getEffectivePrice(clientId, productId) {
  const custom = state.clientPrices?.[clientId]?.[productId];
  const prod = state.products.find((p) => p.id === productId);
  if (typeof custom === "number") {
    return { price: custom, isSpecial: true };
  }
  return { price: prod ? prod.defaultPrice : 0, isSpecial: false };
}

function calcStatementTotals(items) {
  let taxFreeSupply = 0;
  let taxableSupply = 0;
  let vat = 0;

  for (const item of items) {
    const supply = Math.round(item.quantity * item.unitPrice);
    if (item.taxType === "taxable") {
      taxableSupply += supply;
      vat += Math.round(supply * 0.1);
    } else {
      taxFreeSupply += supply;
    }
  }
  const supplyTotal = taxFreeSupply + taxableSupply;
  return {
    taxFreeSupply,
    taxableSupply,
    supplyTotal,
    vat,
    grandTotal: supplyTotal + vat,
  };
}

function calcClientBalance(clientId) {
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return { opening: 0, billed: 0, paid: 0, balance: 0 };

  const billed = state.statements
    .filter((s) => s.clientId === clientId)
    .reduce((acc, s) => acc + calcStatementTotals(s.items).grandTotal, 0);

  const paid = state.payments
    .filter((p) => p.clientId === clientId)
    .reduce((acc, p) => acc + p.amount, 0);

  return {
    opening: client.openingBalance,
    billed,
    paid,
    balance: client.openingBalance + billed - paid,
  };
}

function nextStatementNo(dateStr) {
  const compact = (dateStr || todayStr()).replaceAll("-", "");
  const seq = String(state.statements.length + 1).padStart(3, "0");
  return `ST-${compact}-${seq}`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
}

// ==================== Tab Switching ====================
function switchTab(tabId) {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabId}`);
  });
  const meta = TAB_META[tabId];
  if (meta) {
    document.getElementById("page-title").textContent = meta.title;
    document.getElementById("page-subtitle").textContent = meta.subtitle;
  }
  renderAll();
}

// ==================== Topbar KPIs ====================
function renderTopKPIs() {
  const today = todayStr();
  const todayCount = state.statements.filter((s) => s.issueDate === today).length;
  let totalBalance = 0;
  let overdueClients = 0;

  for (const c of state.clients) {
    const b = calcClientBalance(c.id).balance;
    totalBalance += b;
    if (b > 0) overdueClients++;
  }

  document.getElementById("kpi-today-count").textContent = `${todayCount}건`;
  document.getElementById("kpi-total-balance").textContent = `${fmt(totalBalance)}원`;
  document.getElementById("nav-overdue-count").textContent = overdueClients;
}

// ==================== Populate Dropdowns ====================
function populateSelects() {
  const clientSelectIds = ["st-client-select", "ai-client-select", "mob-client-select", "price-client-select"];
  for (const id of clientSelectIds) {
    const sel = document.getElementById(id);
    const prev = sel.value;
    sel.innerHTML = state.clients
      .map((c) => `<option value="${c.id}">${c.name} (${c.contact})</option>`)
      .join("");
    if (prev && state.clients.some((c) => c.id === prev)) {
      sel.value = prev;
    }
  }

  const stClientId = document.getElementById("st-client-select").value;
  const prodSel = document.getElementById("st-product-select");
  const prevProd = prodSel.value;
  prodSel.innerHTML = state.products
    .map((p) => {
      const { price, isSpecial } = getEffectivePrice(stClientId, p.id);
      const badge = isSpecial ? " ★특단가" : "";
      return `<option value="${p.id}">${p.name} (${p.unit}) — ${fmt(price)}원${badge}</option>`;
    })
    .join("");
  if (prevProd && state.products.some((p) => p.id === prevProd)) {
    prodSel.value = prevProd;
  }
}

// ==================== Screen 1: 거래명세서 ====================
function renderStatementScreen() {
  const clientId = document.getElementById("st-client-select").value;
  const dateVal = document.getElementById("st-date").value || todayStr();
  const noteVal = document.getElementById("st-note").value || "-";
  const client = state.clients.find((c) => c.id === clientId);

  // Draft table
  const draftTbody = document.getElementById("st-draft-tbody");
  if (draftItems.length === 0) {
    draftTbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:18px;">위에서 품목을 추가하거나 하단 이력을 클릭해 보세요.</td></tr>`;
  } else {
    draftTbody.innerHTML = draftItems
      .map((item, idx) => {
        const supply = Math.round(item.quantity * item.unitPrice);
        return `
          <tr>
            <td><strong>${item.name}</strong> <span class="muted">(${item.unit})</span></td>
            <td>${item.taxType === "taxable" ? '<span class="tag tag-taxable">과세</span>' : '<span class="tag tag-taxfree">면세</span>'}</td>
            <td class="num">${item.quantity}</td>
            <td class="num">${fmt(item.unitPrice)}원</td>
            <td class="num"><strong>${fmt(supply)}원</strong></td>
            <td class="num"><button class="btn-icon-del" onclick="removeDraftItem(${idx})">✕</button></td>
          </tr>
        `;
      })
      .join("");
  }

  // Invoice A4 Preview
  const totals = calcStatementTotals(draftItems);
  const prevBal = client ? calcClientBalance(client.id).balance : 0;

  document.getElementById("inv-no").textContent = activePreviewStatementNo;
  document.getElementById("inv-date").textContent = dateVal;
  document.getElementById("inv-cli-name").textContent = client ? client.name : "-";
  document.getElementById("inv-cli-contact").textContent = client ? client.contact : "-";
  document.getElementById("inv-cli-phone").textContent = client ? client.phone : "-";
  document.getElementById("inv-cli-prev-bal").textContent = `${fmt(prevBal)}원`;
  document.getElementById("inv-grand-total").textContent = `₩ ${fmt(totals.grandTotal)}`;
  document.getElementById("inv-taxfree-total").textContent = `${fmt(totals.taxFreeSupply)}원`;
  document.getElementById("inv-taxable-total").textContent = `${fmt(totals.taxableSupply)}원`;
  document.getElementById("inv-vat-total").textContent = `${fmt(totals.vat)}원`;
  document.getElementById("inv-sum-total").textContent = `${fmt(totals.grandTotal)}원`;
  document.getElementById("inv-note").textContent = noteVal;

  const invTbody = document.getElementById("inv-items-tbody");
  if (draftItems.length === 0) {
    invTbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#9ca3af;padding:24px;">품목을 추가하면 거래명세서가 실시간 완성됩니다</td></tr>`;
  } else {
    invTbody.innerHTML = draftItems
      .map((item) => {
        const supply = Math.round(item.quantity * item.unitPrice);
        return `
          <tr>
            <td>${item.name}</td>
            <td>${item.unit}</td>
            <td>${item.taxType === "taxable" ? "과세" : "면세"}</td>
            <td class="num">${item.quantity}</td>
            <td class="num">${fmt(item.unitPrice)}</td>
            <td class="num">${fmt(supply)}</td>
          </tr>
        `;
      })
      .join("");
  }

  // History table
  const histTbody = document.getElementById("statement-history-tbody");
  const sorted = [...state.statements].reverse();
  histTbody.innerHTML = sorted
    .map((s) => {
      const cli = state.clients.find((c) => c.id === s.clientId);
      const t = calcStatementTotals(s.items);
      const summary = s.items.length
        ? `${s.items[0].name}${s.items.length > 1 ? ` 외 ${s.items.length - 1}건` : ""}`
        : "-";
      const sourceBadge =
        s.source === "ai_kakao"
          ? '<span class="tag tag-source-ai">✨ AI 카톡</span>'
          : s.source === "web_order"
          ? '<span class="tag tag-source-web">📱 모바일발주</span>'
          : '<span class="tag tag-source-manual">📄 직접발행</span>';
      return `
        <tr class="clickable" onclick="loadStatementToPreview('${s.id}')">
          <td><strong>${s.statementNo}</strong></td>
          <td>${s.issueDate}</td>
          <td>${cli ? cli.name : "-"}</td>
          <td>${sourceBadge}</td>
          <td>${summary}</td>
          <td class="num">${fmt(t.supplyTotal)}원</td>
          <td class="num">${fmt(t.vat)}원</td>
          <td class="num"><strong>${fmt(t.grandTotal)}원</strong></td>
        </tr>
      `;
    })
    .join("");
}

window.removeDraftItem = function (idx) {
  draftItems.splice(idx, 1);
  activePreviewStatementNo = "DRAFT (미발행)";
  renderStatementScreen();
};

window.loadStatementToPreview = function (statementId) {
  const st = state.statements.find((s) => s.id === statementId);
  if (!st) return;
  document.getElementById("st-client-select").value = st.clientId;
  document.getElementById("st-date").value = st.issueDate;
  document.getElementById("st-note").value = st.note || "";
  draftItems = st.items.map((i) => ({ ...i }));
  activePreviewStatementNo = st.statementNo;
  populateSelects();
  renderStatementScreen();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast(`${st.statementNo} 명세서를 불러왔습니다.`);
};

// ==================== Screen 2: AI 카톡 주문 파서 ====================
const KOR_NUM_MAP = [
  ["열", 10],
  ["아홉", 9],
  ["여덟", 8],
  ["일곱", 7],
  ["여섯", 6],
  ["다섯", 5],
  ["넷", 4],
  ["네", 4],
  ["셋", 3],
  ["세", 3],
  ["둘", 2],
  ["두", 2],
  ["하나", 1],
  ["한", 1],
  ["반", 0.5],
];

function parseKoreanKakaoOrder(rawText, clientId) {
  // 1) Normalize Korean numerals attached to common units
  let normalized = rawText;
  const unitsPattern = "(망|단|판|봉|박스|말|개|kg|키로|통|포|팩)";
  for (const [kWord, numVal] of KOR_NUM_MAP) {
    const reg = new RegExp(`${kWord}\\s*${unitsPattern}`, "g");
    normalized = normalized.replace(reg, `${numVal}$1`);
  }
  // Handle standalone "진간장 하나" at end of chunk
  for (const [kWord, numVal] of KOR_NUM_MAP) {
    const regEnd = new RegExp(`\\s+${kWord}(?=[,\\n\\r.!~]|\\s|$)`, "g");
    normalized = normalized.replace(regEnd, ` ${numVal}개`);
  }

  // 2) Split into candidate segments by newline or comma
  const segments = normalized
    .split(/[\n\r,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // Build searchable aliases sorted longest first
  const aliasPairs = [];
  for (const p of state.products) {
    const allNames = [p.name, ...(p.aliases || [])];
    for (const a of allNames) {
      if (a && a.trim().length > 0) {
        aliasPairs.push({ alias: a.trim(), product: p });
      }
    }
  }
  aliasPairs.sort((a, b) => b.alias.length - a.alias.length);

  const matchedMap = new Map();
  const unmatched = [];
  const deliveryNotes = [];

  for (const seg of segments) {
    // Check if it looks like a delivery note
    if (/(뒷문|앞문|새벽|아침|놔주|적재|부탁드려요|안녕|발주합니다|입니다$)/.test(seg) && !/\d/.test(seg)) {
      if (/(뒷문|앞문|새벽|아침|놔주|적재)/.test(seg)) {
        deliveryNotes.push(seg);
      }
      continue;
    }

    let foundInSeg = false;
    let workingSeg = seg;

    for (const { alias, product } of aliasPairs) {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const qtyRegex = new RegExp(`${escaped}[^\\d\\n]{0,6}(\\d+(?:\\.\\d+)?)\\s*${unitsPattern}?`);
      const m = workingSeg.match(qtyRegex);
      if (m) {
        const qty = parseFloat(m[1]);
        const { price, isSpecial } = getEffectivePrice(clientId, product.id);
        if (matchedMap.has(product.id)) {
          matchedMap.get(product.id).quantity += qty;
        } else {
          matchedMap.set(product.id, {
            productId: product.id,
            name: product.name,
            unit: product.unit,
            quantity: qty,
            unitPrice: price,
            isSpecial,
            taxType: product.taxType,
          });
        }
        workingSeg = workingSeg.replace(m[0], " ");
        foundInSeg = true;
      }
    }

    // Detect leftover unmatched item with quantity (e.g., "일회용 수저 1박스")
    const leftoverMatch = workingSeg.match(/([가-힣a-zA-Z\s]{2,14})\s*(\d+(?:\.\d+)?)\s*(망|단|판|봉|박스|말|개|kg|통|팩)/);
    if (leftoverMatch) {
      const rawItem = `${leftoverMatch[1].trim()} ${leftoverMatch[2]}${leftoverMatch[3]}`;
      if (!/^(내일|오늘|아침|새벽)/.test(leftoverMatch[1].trim())) {
        unmatched.push(rawItem);
      }
    } else if (!foundInSeg && /\d+\s*(망|단|판|봉|박스|말|개)/.test(seg)) {
      unmatched.push(seg);
    }
  }

  return {
    clientId,
    items: Array.from(matchedMap.values()),
    unmatched,
    note: deliveryNotes.join(" / ") || "카톡 AI 자동 접수",
  };
}

function renderAiResult() {
  const emptyEl = document.getElementById("ai-result-empty");
  const boxEl = document.getElementById("ai-result-box");
  const statusEl = document.getElementById("ai-parse-status");

  if (!aiParsedResult) {
    emptyEl.classList.remove("hidden");
    boxEl.classList.add("hidden");
    statusEl.textContent = "대기 중";
    return;
  }

  emptyEl.classList.add("hidden");
  boxEl.classList.remove("hidden");
  const client = state.clients.find((c) => c.id === aiParsedResult.clientId);
  statusEl.textContent = `${aiParsedResult.items.length}개 품목 매칭 완료`;

  document.getElementById("ai-detected-note-box").innerHTML = `
    <strong>매칭 거래처:</strong> ${client ? client.name : "-"} &nbsp;|&nbsp;
    <strong>추출 메모:</strong> ${aiParsedResult.note}
  `;

  const tbody = document.getElementById("ai-parsed-tbody");
  tbody.innerHTML = aiParsedResult.items
    .map((item, idx) => {
      const sub = Math.round(item.quantity * item.unitPrice);
      return `
        <tr>
          <td><strong>${item.name}</strong> <span class="muted">(${item.unit})</span></td>
          <td>${item.isSpecial ? '<span class="tag tag-special">★ 특단가 적용</span>' : '<span class="tag tag-taxable">기본단가</span>'}</td>
          <td class="num">${item.quantity}</td>
          <td class="num">${fmt(item.unitPrice)}원</td>
          <td class="num"><strong>${fmt(sub)}원</strong></td>
          <td class="num"><button class="btn-icon-del" onclick="removeAiItem(${idx})">✕</button></td>
        </tr>
      `;
    })
    .join("");

  const unmatchedBox = document.getElementById("ai-unmatched-box");
  if (aiParsedResult.unmatched.length > 0) {
    unmatchedBox.classList.remove("hidden");
    unmatchedBox.innerHTML = `<strong>⚠️ 미등록 품목 감지:</strong> ${aiParsedResult.unmatched.join(", ")} <br><span style="font-size:12px;">[품목 · 거래처 특단가] 탭에서 품목 추가 시 다음부터 자동 매칭됩니다.</span>`;
  } else {
    unmatchedBox.classList.add("hidden");
  }

  const t = calcStatementTotals(aiParsedResult.items);
  document.getElementById("ai-supply-sum").textContent = `${fmt(t.supplyTotal)}원`;
  document.getElementById("ai-tax-sum").textContent = `${fmt(t.vat)}원`;
  document.getElementById("ai-grand-sum").textContent = `${fmt(t.grandTotal)}원`;
}

window.removeAiItem = function (idx) {
  if (!aiParsedResult) return;
  aiParsedResult.items.splice(idx, 1);
  renderAiResult();
};

// ==================== Screen 3: 모바일 웹 발주 시뮬레이터 ====================
function renderMobileOrderScreen() {
  const clientId = document.getElementById("mob-client-select").value;
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return;

  document.getElementById("mob-share-url").textContent = `https://baljutalk.kr/o/${client.slug}`;
  document.getElementById("phone-client-name").textContent = `${client.name} 전용 발주`;

  const listEl = document.getElementById("phone-product-list");
  listEl.innerHTML = state.products
    .map((p) => {
      const { price, isSpecial } = getEffectivePrice(clientId, p.id);
      const qty = mobileCart[p.id] || 0;
      return `
        <div class="phone-prod-item">
          <div>
            <div class="phone-prod-name">${p.name}</div>
            <div class="phone-prod-price">
              ${fmt(price)}원 / ${p.unit}
              ${isSpecial ? '<span class="tag tag-special" style="margin-left:4px;">전용특가</span>' : ""}
            </div>
          </div>
          <div class="stepper">
            <button onclick="updateMobileQty('${p.id}', -1)">−</button>
            <span>${qty}</span>
            <button onclick="updateMobileQty('${p.id}', 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  const cartItems = Object.entries(mobileCart)
    .filter(([, q]) => q > 0)
    .map(([pid, qty]) => {
      const p = state.products.find((x) => x.id === pid);
      const { price } = getEffectivePrice(clientId, pid);
      return { productId: pid, name: p.name, unit: p.unit, quantity: qty, unitPrice: price, taxType: p.taxType };
    });

  const totals = calcStatementTotals(cartItems);
  document.getElementById("phone-cart-total").textContent = `${fmt(totals.grandTotal)}원`;
  document.getElementById("btn-phone-submit").textContent = `발주 제출하기 (${cartItems.length}개 품목)`;
}

window.updateMobileQty = function (productId, delta) {
  const next = Math.max(0, (mobileCart[productId] || 0) + delta);
  if (next === 0) delete mobileCart[productId];
  else mobileCart[productId] = next;
  renderMobileOrderScreen();
};

// ==================== Screen 4: 품목 & 거래처별 특단가 ====================
function renderPricingScreen() {
  const clientId = document.getElementById("price-client-select").value;
  const tbody = document.getElementById("pricing-tbody");

  tbody.innerHTML = state.products
    .map((p) => {
      const { price, isSpecial } = getEffectivePrice(clientId, p.id);
      return `
        <tr>
          <td><strong>${p.name}</strong></td>
          <td>${p.unit}</td>
          <td>${p.taxType === "taxable" ? '<span class="tag tag-taxable">과세 10%</span>' : '<span class="tag tag-taxfree">면세</span>'}</td>
          <td class="muted">${(p.aliases || []).join(", ")}</td>
          <td class="num">${fmt(p.defaultPrice)}원</td>
          <td class="num">
            <input
              type="number"
              class="price-edit-input"
              value="${price}"
              onchange="updateClientSpecialPrice('${clientId}', '${p.id}', this.value)"
            />
          </td>
          <td>
            ${
              isSpecial
                ? `<span class="tag tag-special">★ 특단가</span> <button class="btn-icon-del" title="기본단가로 복원" onclick="resetClientSpecialPrice('${clientId}', '${p.id}')">↺</button>`
                : '<span class="muted" style="font-size:12px;">기본 적용</span>'
            }
          </td>
        </tr>
      `;
    })
    .join("");
}

window.updateClientSpecialPrice = function (clientId, productId, rawVal) {
  const val = parseInt(rawVal, 10);
  if (isNaN(val) || val < 0) return;
  const prod = state.products.find((p) => p.id === productId);
  if (!state.clientPrices[clientId]) state.clientPrices[clientId] = {};

  if (prod && val === prod.defaultPrice) {
    delete state.clientPrices[clientId][productId];
  } else {
    state.clientPrices[clientId][productId] = val;
  }
  saveState();
  populateSelects();
  renderPricingScreen();
  showToast("거래처별 특단가가 저장되었습니다.");
};

window.resetClientSpecialPrice = function (clientId, productId) {
  if (state.clientPrices[clientId]) {
    delete state.clientPrices[clientId][productId];
    saveState();
    populateSelects();
    renderPricingScreen();
    showToast("기본 단가로 복원했습니다.");
  }
};

// ==================== Screen 5: 미수금 장부 & 홈택스 마감 ====================
function renderLedgerScreen() {
  let sumOpen = 0;
  let sumBilled = 0;
  let sumPaid = 0;
  let sumBal = 0;

  const tbody = document.getElementById("ledger-tbody");
  tbody.innerHTML = state.clients
    .map((c) => {
      const b = calcClientBalance(c.id);
      sumOpen += b.opening;
      sumBilled += b.billed;
      sumPaid += b.paid;
      sumBal += b.balance;
      return `
        <tr>
          <td><strong>${c.name}</strong></td>
          <td>${c.contact} <span class="muted">(${c.phone})</span></td>
          <td class="num">${fmt(b.opening)}원</td>
          <td class="num text-primary">${fmt(b.billed)}원</td>
          <td class="num text-success">${fmt(b.paid)}원</td>
          <td class="num"><strong class="${b.balance > 0 ? "text-danger" : ""}">${fmt(b.balance)}원</strong></td>
          <td>
            <div style="display:flex;gap:6px;">
              <button class="btn-primary btn-sm" onclick="openPaymentModal('${c.id}')">+ 입금등록</button>
              <button class="btn-kakao btn-sm" onclick="openBalanceKakao('${c.id}')">💬 알림톡</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("led-kpi-opening").textContent = `${fmt(sumOpen)}원`;
  document.getElementById("led-kpi-billed").textContent = `${fmt(sumBilled)}원`;
  document.getElementById("led-kpi-paid").textContent = `${fmt(sumPaid)}원`;
  document.getElementById("led-kpi-balance").textContent = `${fmt(sumBal)}원`;

  const payTbody = document.getElementById("payments-tbody");
  const sortedPays = [...state.payments].reverse();
  payTbody.innerHTML = sortedPays
    .map((p) => {
      const cli = state.clients.find((c) => c.id === p.clientId);
      return `
        <tr>
          <td>${p.paidDate}</td>
          <td><strong>${cli ? cli.name : "-"}</strong></td>
          <td>${p.method}</td>
          <td class="muted">${p.memo || "-"}</td>
          <td class="num text-success"><strong>+${fmt(p.amount)}원</strong></td>
        </tr>
      `;
    })
    .join("");
}

window.openPaymentModal = function (clientId) {
  const cli = state.clients.find((c) => c.id === clientId);
  if (!cli) return;
  const bal = calcClientBalance(clientId).balance;
  document.getElementById("pay-client-id").value = clientId;
  document.getElementById("pay-client-name").value = `${cli.name} (현재 미수금: ${fmt(bal)}원)`;
  document.getElementById("pay-date").value = todayStr();
  document.getElementById("pay-amount").value = bal > 0 ? bal : "";
  document.getElementById("pay-memo").value = "";
  document.getElementById("payment-modal").classList.remove("hidden");
};

window.openBalanceKakao = function (clientId) {
  const cli = state.clients.find((c) => c.id === clientId);
  if (!cli) return;
  const b = calcClientBalance(clientId);
  const msg = `[${state.supplier.name}] 월간 정산 안내

안녕하세요, ${cli.name} ${cli.contact}.
현재 기준 거래 정산 내역을 안내드립니다.

• 전월 이월: ${fmt(b.opening)}원
• 당월 출고: ${fmt(b.billed)}원
• 당월 입금: ${fmt(b.paid)}원
• 현재 미수 잔액: ${fmt(b.balance)}원

입금계좌: ${state.supplier.bankAccount}
항상 이용해 주셔서 감사합니다.`;

  document.getElementById("kakao-preview-text").textContent = msg;
  document.getElementById("kakao-modal").classList.remove("hidden");
};

function exportHometaxCSV() {
  // UTF-8 BOM for Korean Excel compatibility
  const headers = ["거래처명", "담당자", "연락처", "전월이월", "면세공급가", "과세공급가", "부가세", "당월출고합계", "당월입금액", "현재미수잔액"];
  const rows = state.clients.map((c) => {
    const b = calcClientBalance(c.id);
    const cliSts = state.statements.filter((s) => s.clientId === c.id);
    let taxFree = 0;
    let taxable = 0;
    let vat = 0;
    for (const s of cliSts) {
      const t = calcStatementTotals(s.items);
      taxFree += t.taxFreeSupply;
      taxable += t.taxableSupply;
      vat += t.vat;
    }
    return [c.name, c.contact, c.phone, b.opening, taxFree, taxable, vat, b.billed, b.paid, b.balance];
  });

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `발주톡_월마감_홈택스합계표_${todayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("홈택스 월 마감 CSV 파일이 다운로드되었습니다.");
}

// ==================== Issue Statement Action ====================
function commitStatement({ clientId, issueDate, items, source, note }) {
  if (!items || items.length === 0) {
    showToast("최소 1개 이상의 품목을 추가해 주세요.");
    return null;
  }
  const statementNo = nextStatementNo(issueDate);
  const newSt = {
    id: `st-${Date.now()}`,
    statementNo,
    issueDate: issueDate || todayStr(),
    clientId,
    source: source || "manual",
    note: note || "",
    items: items.map((i) => ({
      productId: i.productId,
      name: i.name,
      unit: i.unit,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      taxType: i.taxType,
    })),
  };
  state.statements.push(newSt);
  saveState();
  return newSt;
}

// ==================== Render All & Bind Events ====================
function renderAll() {
  populateSelects();
  renderTopKPIs();
  renderStatementScreen();
  renderAiResult();
  renderMobileOrderScreen();
  renderPricingScreen();
  renderLedgerScreen();
}

function bindEvents() {
  // Navigation
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Reset sample data
  document.getElementById("btn-reset-data").addEventListener("click", () => {
    state = createSeedState();
    saveState();
    draftItems = [];
    aiParsedResult = null;
    mobileCart = {};
    activePreviewStatementNo = "DRAFT (미발행)";
    renderAll();
    showToast("샘플 데이터가 초기화되었습니다.");
  });

  // Statement screen controls
  document.getElementById("st-client-select").addEventListener("change", () => {
    populateSelects();
    renderStatementScreen();
  });
  document.getElementById("st-date").addEventListener("change", renderStatementScreen);
  document.getElementById("st-note").addEventListener("input", renderStatementScreen);

  document.getElementById("btn-add-st-item").addEventListener("click", () => {
    const clientId = document.getElementById("st-client-select").value;
    const productId = document.getElementById("st-product-select").value;
    const qty = parseFloat(document.getElementById("st-qty").value);
    if (!productId || isNaN(qty) || qty <= 0) return;

    const prod = state.products.find((p) => p.id === productId);
    const { price } = getEffectivePrice(clientId, productId);

    const existing = draftItems.find((i) => i.productId === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      draftItems.push({
        productId: prod.id,
        name: prod.name,
        unit: prod.unit,
        quantity: qty,
        unitPrice: price,
        taxType: prod.taxType,
      });
    }
    activePreviewStatementNo = "DRAFT (미발행)";
    renderStatementScreen();
  });

  document.getElementById("btn-issue-statement").addEventListener("click", () => {
    const clientId = document.getElementById("st-client-select").value;
    const issueDate = document.getElementById("st-date").value || todayStr();
    const note = document.getElementById("st-note").value;
    const created = commitStatement({
      clientId,
      issueDate,
      items: draftItems,
      source: "manual",
      note,
    });
    if (created) {
      activePreviewStatementNo = created.statementNo;
      renderAll();
      showToast(`${created.statementNo} 발행 완료! 미수금 장부에 자동 반영되었습니다.`);
    }
  });

  document.getElementById("btn-print-statement").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-kakao-share").addEventListener("click", () => {
    const clientId = document.getElementById("st-client-select").value;
    const cli = state.clients.find((c) => c.id === clientId);
    const t = calcStatementTotals(draftItems);
    const msg = `[${state.supplier.name}] 거래명세서 도착

${cli ? cli.name : ""} ${cli ? cli.contact : ""}님,
${document.getElementById("st-date").value || todayStr()} 납품 거래명세서가 발행되었습니다.

• 품목 수: ${draftItems.length}건
• 공급가액: ${fmt(t.supplyTotal)}원
• 부가세: ${fmt(t.vat)}원
• 총 합계: ${fmt(t.grandTotal)}원

아래 버튼을 눌러 명세서를 확인해 주세요.`;
    document.getElementById("kakao-preview-text").textContent = msg;
    document.getElementById("kakao-modal").classList.remove("hidden");
  });

  // AI Kakao Parser controls
  document.querySelectorAll(".btn-chip[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = KAKAO_PRESETS[Number(btn.dataset.preset)];
      document.getElementById("ai-client-select").value = preset.clientId;
      document.getElementById("ai-raw-text").value = preset.text;
    });
  });

  document.getElementById("btn-run-ai-parse").addEventListener("click", () => {
    const clientId = document.getElementById("ai-client-select").value;
    const rawText = document.getElementById("ai-raw-text").value.trim();
    if (!rawText) {
      showToast("카톡 주문 원문을 입력하거나 예시 버튼을 눌러 주세요.");
      return;
    }
    aiParsedResult = parseKoreanKakaoOrder(rawText, clientId);
    renderAiResult();
    if (aiParsedResult.items.length > 0) {
      showToast(`${aiParsedResult.items.length}개 품목과 거래처 특단가를 3초 만에 매칭했습니다!`);
    } else {
      showToast("매칭된 품목이 없습니다. 품목명과 수량을 확인해 주세요.");
    }
  });

  document.getElementById("btn-ai-commit").addEventListener("click", () => {
    if (!aiParsedResult || aiParsedResult.items.length === 0) return;
    const created = commitStatement({
      clientId: aiParsedResult.clientId,
      issueDate: todayStr(),
      items: aiParsedResult.items,
      source: "ai_kakao",
      note: aiParsedResult.note,
    });
    if (created) {
      loadStatementToPreview(created.id);
      switchTab("statement");
      showToast(`✨ AI 주문이 ${created.statementNo} 명세서로 즉시 발행되었습니다!`);
    }
  });

  document.getElementById("btn-ai-to-draft").addEventListener("click", () => {
    if (!aiParsedResult || aiParsedResult.items.length === 0) return;
    document.getElementById("st-client-select").value = aiParsedResult.clientId;
    document.getElementById("st-date").value = todayStr();
    document.getElementById("st-note").value = aiParsedResult.note;
    draftItems = aiParsedResult.items.map((i) => ({ ...i }));
    activePreviewStatementNo = "DRAFT (AI 변환)";
    switchTab("statement");
    showToast("AI 파싱 결과를 명세서 작성 화면으로 옮겼습니다.");
  });

  // Mobile order simulator
  document.getElementById("mob-client-select").addEventListener("change", () => {
    mobileCart = {};
    renderMobileOrderScreen();
  });

  document.getElementById("btn-copy-mob-url").addEventListener("click", () => {
    const url = document.getElementById("mob-share-url").textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    showToast(`거래처 전용 발주 링크 복사 완료: ${url}`);
  });

  document.getElementById("btn-phone-submit").addEventListener("click", () => {
    const clientId = document.getElementById("mob-client-select").value;
    const items = Object.entries(mobileCart)
      .filter(([, q]) => q > 0)
      .map(([pid, qty]) => {
        const p = state.products.find((x) => x.id === pid);
        const { price } = getEffectivePrice(clientId, pid);
        return { productId: pid, name: p.name, unit: p.unit, quantity: qty, unitPrice: price, taxType: p.taxType };
      });
    if (items.length === 0) {
      showToast("먼저 + 버튼으로 발주할 품목 수량을 담아주세요.");
      return;
    }
    const created = commitStatement({
      clientId,
      issueDate: todayStr(),
      items,
      source: "web_order",
      note: "거래처 모바일 웹 직접 발주",
    });
    if (created) {
      mobileCart = {};
      renderAll();
      showToast(`📱 모바일 발주 접수 완료! (${created.statementNo} 자동 생성)`);
    }
  });

  // Pricing screen
  document.getElementById("price-client-select").addEventListener("change", renderPricingScreen);

  document.getElementById("btn-add-product").addEventListener("click", () => {
    const name = document.getElementById("new-prod-name").value.trim();
    const unit = document.getElementById("new-prod-unit").value.trim() || "개";
    const taxType = document.getElementById("new-prod-tax").value;
    const price = parseInt(document.getElementById("new-prod-price").value, 10);
    const aliasStr = document.getElementById("new-prod-aliases").value.trim();

    if (!name || isNaN(price) || price < 0) {
      showToast("품목명과 기본 공급단가를 정확히 입력해 주세요.");
      return;
    }
    const aliases = aliasStr
      ? aliasStr.split(",").map((s) => s.trim()).filter(Boolean)
      : [name.split("(")[0].trim()];

    state.products.push({
      id: `p-${Date.now()}`,
      name,
      unit,
      defaultPrice: price,
      taxType,
      aliases,
    });
    saveState();
    document.getElementById("new-prod-name").value = "";
    document.getElementById("new-prod-price").value = "";
    document.getElementById("new-prod-aliases").value = "";
    renderAll();
    showToast(`신규 품목 '${name}' 등록 완료!`);
  });

  // Ledger & Modals
  document.getElementById("btn-export-hometax").addEventListener("click", exportHometaxCSV);

  const closePayModal = () => document.getElementById("payment-modal").classList.add("hidden");
  document.getElementById("btn-close-payment-modal").addEventListener("click", closePayModal);
  document.getElementById("btn-cancel-payment").addEventListener("click", closePayModal);

  document.getElementById("btn-save-payment").addEventListener("click", () => {
    const clientId = document.getElementById("pay-client-id").value;
    const paidDate = document.getElementById("pay-date").value || todayStr();
    const method = document.getElementById("pay-method").value;
    const amount = parseInt(document.getElementById("pay-amount").value, 10);
    const memo = document.getElementById("pay-memo").value.trim();

    if (!clientId || isNaN(amount) || amount <= 0) {
      showToast("올바른 입금액을 입력해 주세요.");
      return;
    }
    state.payments.push({
      id: `pay-${Date.now()}`,
      clientId,
      paidDate,
      method,
      amount,
      memo,
    });
    saveState();
    closePayModal();
    renderAll();
    showToast(`${fmt(amount)}원 입금 반영 완료! 미수금이 즉시 차감되었습니다.`);
  });

  const closeKakaoModal = () => document.getElementById("kakao-modal").classList.add("hidden");
  document.getElementById("btn-close-kakao-modal").addEventListener("click", closeKakaoModal);
  document.getElementById("btn-confirm-kakao").addEventListener("click", closeKakaoModal);
}

// ==================== Bootstrap ====================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("st-date").value = todayStr();
  // Preload first statement items into preview so screen 1 looks rich immediately
  if (state.statements.length > 0) {
    const first = state.statements[0];
    draftItems = first.items.map((i) => ({ ...i }));
    activePreviewStatementNo = first.statementNo;
    document.getElementById("st-note").value = first.note || "";
  }
  bindEvents();
  renderAll();
});

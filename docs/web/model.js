import {locale,tr,pick} from './locale.js';
/** 같이타 browser-local prototype data. No network or account operations. */
export const STORAGE_KEY = 'gatita.pages.demo.v1';
const COLORS = ['mint', 'blue', 'purple', 'amber'];
const MAX_PARTIES = 50;
const MAX_RIDES = 30000;
const MAX_FARE = 1000000;
const idOK = x => typeof x === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(x);
const textOK = (x, max, empty = false) => typeof x === 'string' && x.length <= max && (empty || x.trim().length > 0);
const plain = x => !!x && typeof x === 'object' && !Array.isArray(x) && Object.getPrototypeOf(x) === Object.prototype;
const own = (x, key) => Object.prototype.hasOwnProperty.call(x, key);
const moneyOK = x => Number.isSafeInteger(x) && x >= 0 && x <= MAX_FARE;
const validMonth = x => typeof x === 'string' && /^20\d\d-(0[1-9]|1[0-2])$/.test(x);
const validDate = x => {
  if (typeof x !== 'string' || !/^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(x)) return false;
  const d = new Date(`${x}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === x;
};
const validTime = x => typeof x === 'string' && x.length < 40 && Number.isFinite(Date.parse(x));
const short = (x, max) => String(x ?? '').trim().slice(0, max);
const paymentKey = (partyId, memberId, month) => `${partyId}:${memberId}:${month}`;
const recordAmount = (party, ride) => moneyOK(ride.amount) ? ride.amount : fare(party, ride.direction);

export function uid(prefix = 'id') {
  const p = short(prefix, 20).replace(/[^a-zA-Z0-9_-]/g, '') || 'id';
  return `${p}-${globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`}`;
}

export function monthKey(date = new Date()) {
  if (typeof date === 'string' && validMonth(date.slice(0, 7))) return date.slice(0, 7);
  const d = date instanceof Date ? date : new Date(date);
  if (!Number.isFinite(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function getParty(state, id) { return state.parties.find(p => p.id === id); }
export function getMember(party, id) { return party?.members.find(m => m.id === id); }
export function fare(party, direction) { return direction === 'am' ? party.amFare : direction === 'pm' ? party.pmFare : direction === 'flat' ? party.amFare : 0; }

export function validateState(state) {
  try {
    if (!plain(state) || state.version !== 1 || !plain(state.profile) || !textOK(state.profile.name, 40)) return false;
    if (!Array.isArray(state.parties) || state.parties.length > MAX_PARTIES || !Array.isArray(state.rides) || state.rides.length > MAX_RIDES || !plain(state.settlements)) return false;
    if (Object.keys(state.settlements).length > 10000) return false;
    const partyMap = new Map();
    for (const p of state.parties) {
      if (!plain(p) || !idOK(p.id) || partyMap.has(p.id) || !textOK(p.name, 50) || !textOK(p.origin, 100) || !textOK(p.destination, 100) || !textOK(p.schedule, 120, true)) return false;
      if (!moneyOK(p.amFare) || !moneyOK(p.pmFare) || ![1, 2].includes(p.dailyLimit) || !['leader', 'rider'].includes(p.role) || !COLORS.includes(p.color) || !validTime(p.createdAt) || typeof p.archived !== 'boolean') return false;
      if (!Array.isArray(p.members) || p.members.length < 1 || p.members.length > 30) return false;
      const memberIds = new Set();
      let leaderCount = 0;
      for (const m of p.members) {
        if (!plain(m) || !idOK(m.id) || memberIds.has(m.id) || !textOK(m.name, 40) || !textOK(m.initial, 4) || !['leader', 'rider'].includes(m.role)) return false;
        memberIds.add(m.id);
        if (m.role === 'leader') leaderCount++;
      }
      if (leaderCount !== 1 || !memberIds.has('me') || getMember(p, 'me').role !== p.role) return false;
      partyMap.set(p.id, p);
    }
    const rideIds = new Set();
    const trips = new Set();
    const dailyCounts = new Map();
    for (const r of state.rides) {
      if (!plain(r) || !idOK(r.id) || rideIds.has(r.id) || !idOK(r.partyId) || !idOK(r.memberId) || !validDate(r.date) || !['am', 'pm', 'flat'].includes(r.direction) || !textOK(r.memo, 300, true) || !validTime(r.createdAt)) return false;
      if (own(r, 'amount') && !moneyOK(r.amount)) return false;
      if (own(r, 'boardedAt') && (typeof r.boardedAt !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.boardedAt))) return false;
      const p = partyMap.get(r.partyId);
      const m = getMember(p, r.memberId);
      if (!p || !m || m.role !== 'rider') return false;
      const day = `${p.id}:${m.id}:${r.date}`;
      const trip = `${day}:${r.direction}${r.direction === 'flat' ? ':' + r.id : ''}`;
      if (trips.has(trip)) return false;
      const dailyCount = (dailyCounts.get(day) || 0) + 1;
      // A later rule change must preserve older round-trip records.
      if (dailyCount > 2) return false;
      rideIds.add(r.id); trips.add(trip); dailyCounts.set(day, dailyCount);
    }
    for (const [key, entry] of Object.entries(state.settlements)) {
      const parts = key.split(':');
      if (parts.length !== 3 || !validMonth(parts[2]) || !plain(entry) || typeof entry.paid !== 'boolean' || !Number.isSafeInteger(entry.amount) || entry.amount < 0 || entry.amount > MAX_FARE * 62) return false;
      const p = partyMap.get(parts[0]);
      if (!p || getMember(p, parts[1])?.role !== 'rider') return false;
      if (own(entry, 'paidAmount') && (!Number.isSafeInteger(entry.paidAmount) || entry.paidAmount < 0 || entry.paidAmount > entry.amount)) return false;
      if (entry.paidAt !== null && !validTime(entry.paidAt)) return false;
      if (entry.paid && !validTime(entry.paidAt)) return false;
    }
    return true;
  } catch { return false; }
}

export function loadState() {
  try {
    const saved = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (saved && saved.length < 8000000) {
      const parsed = JSON.parse(saved);
      if (validateState(parsed)) return parsed;
    }
  } catch { /* Private browsing or blocked storage still supports in-memory use. */ }
  return createSeed();
}

export function saveState(state) {
  if (!validateState(state)) return false;
  try {
    if (!globalThis.localStorage) return false;
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch { return false; }
}

export function memberStats(state, partyId, memberId, month = monthKey()) {
  const p = getParty(state, partyId);
  const m = getMember(p, memberId);
  const records = p && m?.role === 'rider'
    ? state.rides.filter(r => r.partyId === partyId && r.memberId === memberId && !r._rejected && monthKey(r.date) === month)
    : [];
  const amount = records.reduce((sum, r) => sum + recordAmount(p, r), 0);
  const amCount = records.filter(r => r.direction === 'am').length;
  const payment = state.settlements[paymentKey(partyId, memberId, month)];
  const paid = Number.isSafeInteger(payment?.paidAmount) ? Math.max(0, Math.min(amount, payment.paidAmount)) : payment?.paid === true && payment.amount === amount ? amount : 0;
  const isPaid = amount > 0 && paid === amount;
  return { count: records.length, amCount, pmCount: records.filter(r => r.direction === 'pm').length, flatCount: records.filter(r => r.direction === 'flat').length, amount, paid, remaining: amount - paid, isPaid, paidAt: isPaid ? payment.paidAt : null };
}

export function partyStats(state, partyId, month = monthKey()) {
  const p = getParty(state, partyId);
  const stats = p ? p.members.filter(m => m.role === 'rider').map(m => memberStats(state, partyId, m.id, month)) : [];
  const sum = key => stats.reduce((total, s) => total + s[key], 0);
  return {
    count: sum('count'), amCount: sum('amCount'), pmCount: sum('pmCount'), flatCount: sum('flatCount'),
    amount: sum('amount'), paid: sum('paid'), remaining: sum('remaining'),
    memberCount: p?.members.length || 0, riderCount: stats.length,
    paidCount: stats.filter(s => s.isPaid).length,
    unsettledCount: stats.filter(s => s.remaining > 0).length,
    activeCount: stats.filter(s => s.count > 0).length,
  };
}

function invalidatePayment(state, partyId, memberId, date) {
  const key = paymentKey(partyId, memberId, monthKey(date));
  const existing = state.settlements[key];
  if (existing?.paid) state.settlements[key] = { ...existing, paid: false, paidAt: null };
}

export function addRide(state, input) {
  if (!input || state.rides.length >= MAX_RIDES) return { ok: false, error: tr("저장할 수 있는 기록 수를 초과했어요. 먼저 백업해 주세요.") };
  const p = getParty(state, input.partyId);
  const m = getMember(p, input.memberId);
  if (!p || p.archived) return { ok: false, error: tr("활동 중인 파티를 선택해 주세요.") };
  if (!m || m.role !== 'rider') return { ok: false, error: tr("탑승자를 선택해 주세요. 운전자에게는 탑승 요금이 발생하지 않아요.") };
  if (p.role === 'rider' && m.id !== 'me') return { ok: false, error: tr("탑승자는 본인의 기록만 추가할 수 있어요.") };
  if (!validDate(input.date)) return { ok: false, error: tr("올바른 탑승 날짜를 입력해 주세요.") };
  if (!['am', 'pm', 'flat'].includes(input.direction)) return { ok: false, error: tr("출근 또는 퇴근을 선택해 주세요.") };
  if (String(input.memo ?? '').length > 300) return { ok: false, error: tr("메모는 300자까지 입력할 수 있어요.") };
  const sameDay = state.rides.filter(r => r.partyId === p.id && r.memberId === m.id && r.date === input.date);
  if (!p._legacyDailyLimit && input.direction !== 'flat' && sameDay.some(r => r.direction === input.direction)) return { ok: false, error: tr("이미 같은 날짜와 방향의 탑승 기록이 있어요.") };
  if (!p._legacyDailyLimit && sameDay.length >= p.dailyLimit) return { ok: false, error: `${tr("이 파티는 하루")} ${p.dailyLimit}${tr("회까지 기록할 수 있어요.")}` };
  const ride = { id: uid('ride'), partyId: p.id, memberId: m.id, date: input.date, direction: input.direction, memo: short(input.memo, 300), createdAt: new Date().toISOString(), amount: fare(p, input.direction) };
  state.rides.push(ride);
  invalidatePayment(state, p.id, m.id, ride.date);
  return { ok: true, ride };
}

export function removeRide(state, id) {
  const i = state.rides.findIndex(r => r.id === id);
  if (i < 0) return { ok: false, error: tr("해당 기록을 찾을 수 없어요.") };
  const r = state.rides[i];
  const p = getParty(state, r.partyId);
  if (!p || (p.role === 'rider' && r.memberId !== 'me')) return { ok: false, error: tr("본인의 기록만 수정할 수 있어요.") };
  state.rides.splice(i, 1);
  invalidatePayment(state, r.partyId, r.memberId, r.date);
  return { ok: true, ride: r };
}

export function createParty(state, input) {
  if (state.parties.length >= MAX_PARTIES) throw new Error(tr("파티는 최대 50개까지 만들 수 있어요."));
  if (!input || !textOK(input.name, 50) || !textOK(input.origin, 100) || !textOK(input.destination, 100)) throw new Error(tr("파티 이름, 출발지, 도착지를 입력해 주세요."));
  if (!moneyOK(input.amFare) || !moneyOK(input.pmFare)) throw new Error(tr("요금은 0원부터 1,000,000원까지 정수로 입력해 주세요."));
  if (![1, 2].includes(input.dailyLimit)) throw new Error(tr("하루 탑승 횟수는 1회 또는 2회를 선택해 주세요."));
  if (input.schedule !== undefined && !textOK(input.schedule, 120, true)) throw new Error(tr("일정은 120자까지 입력할 수 있어요."));
  if (!Array.isArray(input.members) || input.members.length > 29 || input.members.some(n => typeof n !== 'string' || !textOK(n, 40))) throw new Error(tr("함께할 멤버 이름을 확인해 주세요."));
  const names = [...new Set(input.members.map(n => n.trim()))].filter(n => n !== state.profile.name);
  const p = {
    id: uid('party'), name: input.name.trim(), origin: input.origin.trim(), destination: input.destination.trim(),
    schedule: short(input.schedule, 120), amFare: input.amFare, pmFare: input.pmFare,
    dailyLimit: input.dailyLimit, role: 'leader', fareMode: 'split', color: COLORS[state.parties.length % COLORS.length],
    members: [{ id: 'me', name: state.profile.name, initial: state.profile.name.slice(0, 1), role: 'leader' }, ...names.map(name => ({ id: uid('member'), name, initial: name.slice(0, 1), role: 'rider' }))],
    createdAt: new Date().toISOString(), archived: false,
  };
  state.parties.unshift(p);
  return p;
}

export function setPaid(state, partyId, memberId, month, paid) {
  const p = getParty(state, partyId);
  if (!p || p.role !== 'leader') return { ok: false, error: tr("정산 확인은 파티 리더가 할 수 있어요.") };
  if (getMember(p, memberId)?.role !== 'rider' || !validMonth(month) || typeof paid !== 'boolean') return { ok: false, error: tr("멤버와 정산 기간을 확인해 주세요.") };
  const stats = memberStats(state, partyId, memberId, month);
  if (paid && stats.amount <= 0) return { ok: false, error: tr("정산할 이용 금액이 없어요.") };
  state.settlements[paymentKey(partyId, memberId, month)] = { paid, paidAt: paid ? new Date().toISOString() : null, amount: stats.amount };
  return { ok: true };
}

export function settlementText(state, partyId, memberId, month = monthKey()) {
  const p = getParty(state, partyId), m = getMember(p, memberId);
  if (!p || !m || m.role !== 'rider' || !validMonth(month)) return '';
  const s = memberStats(state, partyId, memberId, month);
  const [year, mo] = month.split('-').map(Number);
  const days = new Date(year, mo, 0).getDate();
  const won = amount => new Intl.NumberFormat(locale).format(amount) + tr("원");
  if (locale !== 'ko') {
    const dayText = n => new Intl.DateTimeFormat(locale,{year:'numeric',month:'long',day:'numeric'}).format(new Date(year, mo-1, n, 12));
    const byDirection = [[tr("일반 탑승"),s.flatCount],[tr("출근"),s.amCount],[tr("퇴근"),s.pmCount]]
      .filter(([,count])=>count>0).map(([label,count])=>label+' '+count).join(' · ');
    return [
      tr("안녕하세요, 같이타입니다."), '',
      m.name + ' · ' + p.name, '',
      tr("• 이용 기간:")+' '+dayText(1)+' – '+dayText(days),
      tr("• 이동 구간:")+' '+p.origin+' ↔ '+p.destination,
      tr("• 탑승 횟수: 총")+' '+s.count+(byDirection?' ('+byDirection+')':''),
      tr("• 이용 금액:")+' '+won(s.amount),
      tr("• 정산 상태:")+' '+(s.isPaid?tr("정산 완료"):s.paid>0?tr("일부 입금 확인"):s.amount>0?tr("정산 대기"):tr("이용 내역 없음")),
      ...(!s.isPaid && s.paid>0?[tr("• 입금 확인한 금액:")+' '+won(s.paid)]:[]),
      ...(!s.isPaid && s.remaining>0?[tr("• 정산할 금액:")+' '+won(s.remaining)]:[]),'',
      s.isPaid?tr("입금 확인이 완료되었습니다. 함께해 주셔서 감사합니다."):tr("기록을 확인해 주시고, 내역에 다른 부분이 있으면 파티 리더에게 편하게 말씀해 주세요."),
      ...(!s.isPaid && s.remaining>0?[tr("입금 방법은 파티 리더와 약속한 방법을 이용해 주시면 됩니다."),tr("함께해 주셔서 감사합니다.")]:[])
    ].join('\n');
  }
  return [
    tr("안녕하세요, 같이타입니다."), '',
    `${m.name}${tr("님,")} ${year}${tr("년")} ${mo}${tr("월 ‘")}${p.name}${tr("’ 카풀 이용 내역을 안내드립니다.")}`, '',
    `${tr("• 이용 기간:")} ${mo}${tr("월 1일 ~")} ${mo}${tr("월")} ${days}${tr("일")}`,
    `${tr("• 이동 구간:")} ${p.origin} ↔ ${p.destination}`,
    `${tr("• 탑승 횟수: 총")} ${s.count}${tr("회 (")}${s.flatCount ? `${tr("일반 탑승")} ${s.flatCount}${tr("회 ·")} ` : ''}${tr("출근")} ${s.amCount}${tr("회 · 퇴근")} ${s.pmCount}${tr("회)")}`,
    `${tr("• 이용 금액:")} ${won(s.amount)}`,
    `${tr("• 정산 상태:")} ${s.isPaid ? tr("정산 완료") : s.paid > 0 ? tr("일부 입금 확인") : s.amount > 0 ? tr("정산 대기") : tr("이용 내역 없음")}`,
    ...(!s.isPaid && s.paid > 0 ? [`${tr("• 입금 확인한 금액:")} ${won(s.paid)}`] : []),
    ...(!s.isPaid && s.remaining > 0 ? [`${tr("• 정산할 금액:")} ${won(s.remaining)}`] : []), '',
    s.isPaid ? tr("입금 확인이 완료되었습니다. 함께해 주셔서 감사합니다.") : tr("기록을 확인해 주시고, 내역에 다른 부분이 있으면 파티 리더에게 편하게 말씀해 주세요."),
    ...(!s.isPaid && s.remaining > 0 ? [tr("입금 방법은 파티 리더와 약속한 방법을 이용해 주시면 됩니다."), tr("함께해 주셔서 감사합니다.")] : []),
  ].join('\n');
}

export function createSeed() {
  // Date-only calculations in Korea time. Never create future rides or fill today's quick-add slots.
  const currentDay = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const dayBefore = n => new Date(Date.parse(currentDay+'T00:00:00Z')-n*86400000).toISOString().slice(0,10);
  const member = (id, name, role = 'rider') => ({ id, name, initial: name.slice(0, 1), role });
  const party = (id, name, origin, destination, schedule, amFare, pmFare, dailyLimit, role, color, members) => ({ id, name, origin, destination, schedule, amFare, pmFare, dailyLimit, role, color, members, createdAt: dayBefore(35)+'T00:00:00.000Z', archived: false });
  const state = {
    version: 1,
    profile: { name: pick('하늘','Alex','あおい','Alex','Alex') },
    parties: [
      party('party-commute', tr("성남 → 과천 출근팟"), tr("성남시청"), tr("과천 지식정보타운"), tr("평일 · 출근 07:40 / 퇴근 19:10"), 2500, 2500, 2, 'leader', 'mint', [member('me', pick('하늘','Alex','あおい','Alex','Alex'), 'leader'), member('minsu', tr("김민수")), member('jieun', tr("이지은")), member('seojun', tr("박서준"))]),
      party('party-night', tr("판교 야근 귀가팟"), tr("판교역"), tr("분당 정자역"), tr("화·목 · 퇴근 21:00"), 3000, 3000, 1, 'leader', 'blue', [member('me', pick('하늘','Alex','あおい','Alex','Alex'), 'leader'), member('daeun', tr("정다은")), member('hyunwoo', tr("최현우"))]),
      party('party-wednesday', tr("수요일은 같이 출근"), tr("모란역"), tr("판교 테크노밸리"), tr("수요일 · 출근 08:10 / 퇴근 18:30"), 2000, 2000, 2, 'rider', 'purple', [member('seojin', tr("윤서진"), 'leader'), member('me', pick('하늘','Alex','あおい','Alex','Alex')), member('doyun', tr("한도윤"))]),
      party('party-weekend', tr("주말 러닝 크루"), tr("분당 중앙공원"), tr("서울숲"), tr("토요일 · 출발 08:00 / 귀가 11:30"), 1500, 1500, 2, 'rider', 'amber', [member('taeyun', tr("김태윤"), 'leader'), member('me', pick('하늘','Alex','あおい','Alex','Alex')), member('yuna', tr("정유나")), member('haneul', tr("오하늘"))]),
    ],
    rides: [], settlements: {},
  };
  let index = 0;
  const pushRide = (p, m, date, direction, memo = '') => state.rides.push({ id: `seed-${++index}`, partyId: p.id, memberId: m.id, date, direction, memo, createdAt: `${date}T${direction === 'am' ? '00:10' : '10:30'}:00.000Z`, amount: fare(p, direction) });
  for(let n=28;n>0;n--){
    const date=dayBefore(n);
    const wd=new Date(date+'T00:00:00Z').getUTCDay();
    if(wd===6 || wd===0){
      const p=state.parties[3];
      for(const m of p.members.filter(m=>m.role==='rider')){
        pushRide(p,m,date,'am');
        pushRide(p,m,date,'pm');
      }
      continue;
    }
    const p=state.parties[0];
    p.members.slice(1).forEach((m,i)=>{
      pushRide(p,m,date,'am');
      if((n+i)%4)pushRide(p,m,date,'pm');
    });
    if(wd===2||wd===4){
      const p=state.parties[1];
      p.members.slice(1).forEach(m=>pushRide(p,m,date,'pm'));
    }
    if(wd===3){
      const p=state.parties[2];
      p.members.slice(1).forEach(m=>{pushRide(p,m,date,'am');pushRide(p,m,date,'pm')});
    }
  }
  const month=monthKey(currentDay);
  const p=state.parties[0];
  const sample=memberStats(state,p.id,'jieun',month);
  if(sample.amount>0)state.settlements[paymentKey(p.id,'jieun',month)]={paid:true,paidAt:new Date().toISOString(),amount:sample.amount};
  return state;
}

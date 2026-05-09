/* ============================================================
   calendar.js – Logique du calendrier (date.html)
   ============================================================ */

const MONTHS_FR = [
  'Janvier','Février','Mars','Avril','Mai','Juin',
  'Juillet','Août','Septembre','Octobre','Novembre','Décembre'
];

const TIME_SLOTS = [
  '08:00','08:30','09:00','09:30','10:00','10:30',
  '11:00','11:30','14:00','14:30','15:00','15:30'
];

let calDate = new Date();
calDate.setDate(1);

function initCalendar() {
  const monthSel = document.getElementById('monthSel');
  const yearSel  = document.getElementById('yearSel');

  MONTHS_FR.forEach((m, i) => monthSel.add(new Option(m, i)));
  const now = new Date();
  for (let y = now.getFullYear(); y <= now.getFullYear() + 2; y++) {
    yearSel.add(new Option(y, y));
  }

  // Restore saved date if any
  const saved = getState();
  if (saved.date) {
    const d = new Date(saved.date);
    calDate = new Date(d.getFullYear(), d.getMonth(), 1);
  }

  monthSel.value = calDate.getMonth();
  yearSel.value  = calDate.getFullYear();
  renderCalendar();

  // Restore saved time slot
  if (saved.heure) {
    renderTimeSlots();
  }
}

function renderCalendar() {
  const month = parseInt(document.getElementById('monthSel').value);
  const year  = parseInt(document.getElementById('yearSel').value);
  calDate = new Date(year, month, 1);

  const grid      = document.getElementById('calGrid');
  grid.innerHTML  = '';

  const today     = new Date(); today.setHours(0,0,0,0);
  const firstDay  = new Date(year, month, 1).getDay();
  const daysInM   = new Date(year, month + 1, 0).getDate();
  const daysInPrev= new Date(year, month, 0).getDate();

  const savedState = getState();
  const savedDate  = savedState.date ? new Date(savedState.date) : null;

  // Prev month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    grid.appendChild(makeDay(daysInPrev - i, true, true));
  }

  // Current month
  for (let d = 1; d <= daysInM; d++) {
    const dt = new Date(year, month, d);
    const isSunday = dt.getDay() === 0;
    const isPast   = dt < today;
    const isToday  = dt.toDateString() === today.toDateString();

    const el = makeDay(d, false, isSunday || isPast);
    if (isToday) el.classList.add('today');
    if (savedDate && dt.toDateString() === savedDate.toDateString()) {
      el.classList.add('selected');
    }
    if (!isSunday && !isPast) {
      el.onclick = () => pickDay(dt, el);
    }
    grid.appendChild(el);
  }

  // Next month padding
  const total  = firstDay + daysInM;
  const remain = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let d = 1; d <= remain; d++) {
    grid.appendChild(makeDay(d, true, true));
  }
}

function makeDay(n, otherMonth, disabled) {
  const el = document.createElement('div');
  el.className = 'cal-day';
  if (otherMonth) el.classList.add('other-month');
  if (disabled)   el.classList.add('disabled');
  el.textContent = n;
  return el;
}

function pickDay(dt, el) {
  document.querySelectorAll('.cal-day.selected').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');

  const state = getState();
  state.date  = dt.toISOString();
  state.heure = null;
  saveState(state);

  renderTimeSlots();
}

function changeMonth(dir) {
  const month = parseInt(document.getElementById('monthSel').value) + dir;
  const year  = parseInt(document.getElementById('yearSel').value);
  const d     = new Date(year, month, 1);
  document.getElementById('monthSel').value = d.getMonth();
  document.getElementById('yearSel').value  = d.getFullYear();
  renderCalendar();
}

function renderTimeSlots() {
  const wrap = document.getElementById('timeSlots');
  const grid = document.getElementById('slotsGrid');
  wrap.style.display = 'block';
  grid.innerHTML = '';

  const saved = getState();

  TIME_SLOTS.forEach(t => {
    const btn = document.createElement('button');
    btn.className   = 'slot-btn';
    btn.textContent = t;
    if (saved.heure === t) btn.classList.add('selected');
    btn.onclick = () => pickSlot(t, btn);
    grid.appendChild(btn);
  });
}

function pickSlot(t, el) {
  document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');

  const state = getState();
  state.heure = t;
  saveState(state);
}

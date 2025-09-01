// Prevent future dates
const todayISO = new Date().toISOString().split('T')[0];
document.getElementById('dob').setAttribute('max', todayISO);

const dobInput = document.getElementById('dob');
const errorMsg = document.getElementById('errorMsg');

const yearsEl = document.getElementById('years');
const monthsEl = document.getElementById('months');
const daysEl = document.getElementById('days');
const nextBdayEl = document.getElementById('nextBday');
const turnsEl = document.getElementById('turns');
const weekdayEl = document.getElementById('weekday');
const daysLeftEl = document.getElementById('daysLeft');

function calcExactAge(dob, now) {
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }
  if (months < 0) {
    months += 12;
    years--;
  }
  return { years, months, days };
}

function daysBetween(a, b) {
  const ms = 24*60*60*1000;
  const start = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const end   = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((end - start)/ms);
}

function nextBirthday(dob, now) {
  const next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  return next;
}

function formatDate(d) {
  return d.toLocaleDateString(undefined, {year:'numeric', month:'long', day:'numeric'});
}

document.getElementById('calcBtn').addEventListener('click', () => {
  const val = dobInput.value;
  errorMsg.textContent = "";

  if(!val){
    errorMsg.textContent = "Please select your date of birth.";
    return;
  }

  const dob = new Date(val + 'T00:00:00');
  const now = new Date();

  if(dob > now){
    errorMsg.textContent = "Future date not allowed.";
    return;
  }

  const exact = calcExactAge(dob, now);
  yearsEl.textContent = exact.years;
  monthsEl.textContent = exact.months;
  daysEl.textContent = exact.days;

  const next = nextBirthday(dob, now);
  nextBdayEl.textContent = formatDate(next);
  weekdayEl.textContent = next.toLocaleDateString(undefined, {weekday:'long'});
  daysLeftEl.textContent = daysBetween(now, next);
  turnsEl.textContent = exact.years + 1;
});

function showDay(dayId, el) {
  const days = document.querySelectorAll('.day');
  const buttons = document.querySelectorAll('.days button');

  days.forEach(day => day.classList.remove('active'));
  buttons.forEach(btn => btn.classList.remove('active'));

  document.getElementById(dayId).classList.add('active');
  el.classList.add('active');
}
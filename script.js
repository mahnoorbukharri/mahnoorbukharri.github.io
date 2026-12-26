const musicButton = document.getElementById('music-button');
const dialog = document.getElementById('music-dialog');
const closeButton = dialog.querySelector('.close');
musicButton.addEventListener('click', () => dialog.showModal());
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => musicButton.focus());

/* Each tick is spaced by two 32px graph squares, measured from the origin. */
const xTicks = document.querySelector('.x-ticks');
const yTicks = document.querySelector('.y-ticks');
function labelAxes() {
  xTicks.replaceChildren();
  yTicks.replaceChildren();
  const maxX = Math.ceil(xTicks.clientWidth / 64);
  const maxY = Math.ceil(yTicks.clientHeight / 64);
  function add(parent, n, shift, origin, size) {
    if (origin + shift < 22 || origin + shift > size - 22) return;
    const tick = document.createElement('i');
    tick.className = 'axis-tick';
    tick.style.setProperty('--offset', shift + 'px');
    const label = document.createElement('span');
    label.textContent = n < 0 ? '−' + Math.abs(n) : String(n);
    tick.append(label);
    parent.append(tick);
  }
  const mobile = window.innerWidth <= 720;
  for (let i = -maxX; i <= maxX; i++) {
    if (i) add(xTicks, i, i * 64, xTicks.clientWidth * (mobile ? .520833 : .541667), xTicks.clientWidth);
  }
  for (let i = -maxY; i <= maxY; i++) {
    if (i) add(yTicks, i, -i * 64, yTicks.clientHeight * (mobile ? .469613 : .524862), yTicks.clientHeight);
  }
}
labelAxes();
new ResizeObserver(labelAxes).observe(document.querySelector('.notebook'));

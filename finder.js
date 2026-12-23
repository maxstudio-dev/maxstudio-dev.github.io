// Shows only the rows that match what was typed.
{
const q = document.getElementById('q'), none = document.getElementById('none'), rows = [...document.querySelectorAll('tbody tr')]
q.closest('p').hidden = false
q.addEventListener('input', () => {
  const s = q.value.trim().toLowerCase()
  let n = 0
  for (const r of rows) {
    const hit = !s || (s[0] === '.' ? r.dataset.k.split(' ').some((w) => w.startsWith(s)) : r.dataset.k.includes(s))
    r.hidden = !hit; r.classList.toggle('hit', !!s && hit); n += hit
  }
  none.textContent = n ? '' : 'None of the tools opens that file.'
})
}

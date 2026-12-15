// Replays the recorded agent run in the hero. The page is complete without it:
// the route and the full transcript are static markup.
{
  const run = document.getElementById('run');
  const button = document.getElementById('replay');
  const trains = [...run.querySelectorAll('.route')].map((svg) => ({
    dot: svg.querySelector('.train'),
    segs: [...svg.querySelectorAll('[data-seg]')].sort((a, b) => a.dataset.seg - b.dataset.seg),
  }));
  const entries = [...run.querySelectorAll('.log li')];

  // Segments: 0-1 to the analyst, 2 back from the fact-checker, 3 the retry, 4 on air.
  // Segment 1 passes through the analyst, so it reveals the first draft on the way.
  const TRAVEL = [500, 1500, 1300, 900, 1200];
  const PAUSE = [0, 1500, 500, 500, 0];
  let token = 0; // a newer replay cancels an older one

  const wait = (ms) => new Promise((done) => setTimeout(done, ms));

  const place = (seg, t) => {
    for (const { dot, segs } of trains) {
      const p = segs[seg].getPointAtLength(segs[seg].getTotalLength() * t);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
    }
  };

  const reveal = (step) => {
    for (const li of entries) if (Number(li.dataset.step) <= step) li.classList.add('seen');
  };

  const travel = (seg, mine) => new Promise((done) => {
    const start = performance.now();
    const frame = (now) => {
      if (mine !== token) return done();
      const t = Math.min(1, Math.max(0, (now - start) / TRAVEL[seg]));
      place(seg, t * t * (3 - 2 * t));
      if (t < 1) requestAnimationFrame(frame);
      else done();
    };
    requestAnimationFrame(frame);
  });

  const play = async () => {
    const mine = ++token;
    entries.forEach((li) => li.classList.remove('seen'));
    run.classList.add('playing');
    place(0, 0);
    reveal(0);
    await wait(1100);
    for (let seg = 0; seg < TRAVEL.length; seg++) {
      if (mine !== token) return;
      if (seg === 1) reveal(1);
      await travel(seg, mine);
      if (mine !== token) return;
      if (seg === 1) reveal(2);
      if (seg === 4) reveal(4);
      await wait(PAUSE[seg]);
    }
    if (mine === token) run.classList.remove('playing');
  };

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    button.hidden = false;
    button.addEventListener('click', play);
  }
}

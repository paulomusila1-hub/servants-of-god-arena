// Ministry calendar. Edit this list to change events. Dates are YYYY-MM-DD (EAT).
const EVENTS = [
    { start: '2027-01-10', end: '2027-02-19', tag: 'Consecration', title: 'Prayer and Fasting',
      text: 'A season of corporate consecration, fasting and seeking the face of God.' },
    { start: '2027-03-01', end: '2027-03-07', tag: 'e-Conference', title: 'Women of Virtue e-Conference',
      text: 'A week empowering women of faith to walk in grace, wisdom and kingdom purpose.' },
    { start: '2027-04-22', end: '2027-04-25', tag: 'Outreach', title: 'Mission and Evangelism',
      text: 'Taking the gospel out to win souls and extend the Kingdom.' },
    { start: '2027-05-09', end: '2027-05-16', tag: 'e-Conference', title: 'Ascending by the Word e-Conference',
      text: 'Deep scriptural immersion to raise believers into higher spiritual stature.' },
    { start: '2027-09-10', tag: 'Revival', title: 'Ephphata Revival Meeting',
      text: 'Our revival gathering for open doors, healing, deliverance and fresh fire.' },
    { start: '2027-11-19', tag: 'Worship', title: 'Worship Experience',
      text: 'Praise, prophetic worship and ministering to the Lord in unity.' },
    { start: '2027-12-12', tag: 'Retreat', title: 'Workers Retreat',
      text: 'A time for those who serve to be refreshed and refocused.' }
];

(() => {
    const grid = document.getElementById('eventsGrid');
    const $ = id => document.getElementById(id);
    if (grid) {
        const startOf = e => new Date(`${e.start}T00:00:00+03:00`);
        const endOf = e => new Date(`${e.end || e.start}T23:59:59+03:00`);
        const format = d => new Date(`${d}T12:00:00+03:00`)
            .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Africa/Nairobi' });
        const dates = e => `${format(e.start)}${e.end ? ' – ' + format(e.end) : ''} ${e.start.slice(0, 4)}`;
        let shown = '';

        const tick = () => {
            const now = new Date();
            const next = EVENTS.find(e => endOf(e) >= now); // list is in date order
            const live = next && startOf(next) <= now;
            const state = `${next?.start}|${live}`;

            if (state !== shown) {
                shown = state;
                grid.innerHTML = EVENTS.map(e => {
                    const past = endOf(e) < now;
                    const status = past ? 'Completed' : e === next ? (live ? 'Happening now' : 'Up next') : e.tag;
                    return `<div class="event-card${past ? ' event-card--past' : ''}${e === next ? ' event-card--highlight' : ''}">
                        <div class="event-card-header">
                            <span class="event-date-pill">${dates(e)}</span>
                            <span class="event-status">${status}</span>
                        </div>
                        <h3>${e.title}</h3>
                        <p>${e.text}</p>
                    </div>`;
                }).join('');
                $('nextBadge').textContent = live ? 'Happening now' : 'Next event';
                $('nextTitle').textContent = next ? next.title : 'New dates coming soon';
                $('nextText').textContent = next ? `${dates(next)}. ${next.text}` : '';
                $('nextCountdown').style.display = next && !live ? '' : 'none';
            }

            if (next && !live) {
                const s = Math.floor((startOf(next) - now) / 1000);
                const parts = { cdDays: s / 86400, cdHours: s / 3600 % 24, cdMins: s / 60 % 60, cdSecs: s % 60 };
                for (const id in parts) $(id).textContent = String(Math.floor(parts[id])).padStart(2, '0');
            }
        };
        tick();
        setInterval(tick, 1000);
    }

    // Phone menu: close on outside tap or Escape
    const toggle = $('menuToggle'), links = $('navLinks');
    if (toggle && links) {
        const close = () => {
            links.classList.remove('active');
            toggle.textContent = '☰';
        };
        document.addEventListener('click', e => {
            if (!links.contains(e.target) && !toggle.contains(e.target)) close();
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    }
})();
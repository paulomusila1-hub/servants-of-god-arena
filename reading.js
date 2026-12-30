// Sacred Whispers reading tools. Load AFTER script.js
(() => {
    const body = document.getElementById('todayWhisperBody');
    const list = document.getElementById('pastWhispersList');
    if (!body || !list) return;

    const SIZES = [0.9, 1, 1.15, 1.3];
    let step = 1;
    try {
        const saved = Number(localStorage.getItem('whisperTextStep') ?? 1);
        if (SIZES[saved]) step = saved;
    } catch (e) { /* storage blocked: use the default size */ }

    const bar = document.createElement('div');
    bar.className = 'text-size-bar';
    bar.innerHTML = `
        <span>Text size</span>
        <button type="button" data-change="-1" aria-label="Smaller text">A−</button>
        <button type="button" data-change="1" aria-label="Larger text">A+</button>`;
    body.before(bar);

    // Keeps an open archive whisper from being cut off when its height changes
    function refitOpenItems() {
        document.querySelectorAll('.archive-item.open .archive-content').forEach(c => {
            c.style.maxHeight = c.scrollHeight + 'px';
        });
    }

    function apply() {
        document.documentElement.style.setProperty('--reading-scale', SIZES[step]);
        const [smaller, larger] = bar.querySelectorAll('button');
        smaller.disabled = step === 0;
        larger.disabled = step === SIZES.length - 1;
        refitOpenItems();
    }

    bar.addEventListener('click', e => {
        const button = e.target.closest('button');
        if (!button) return;
        step = Math.min(SIZES.length - 1, Math.max(0, step + Number(button.dataset.change)));
        try { localStorage.setItem('whisperTextStep', step); } catch (err) { /* not saved */ }
        apply();
    });

    // Bring the opened whisper's title to the top of the screen
    list.addEventListener('click', e => {
        const item = e.target.closest('.archive-toggle')?.closest('.archive-item');
        if (!item) return;
        setTimeout(() => {
            if (item.classList.contains('open')) item.scrollIntoView({ block: 'start' });
        }, 380);
    });

    window.addEventListener('resize', refitOpenItems);
    apply();
})();
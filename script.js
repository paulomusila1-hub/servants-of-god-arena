// =========================================
// 1. MOBILE NAVIGATION MENU TOGGLE
// =========================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Switch icon between hamburger (☰) and close (✕)
        menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Automatically close the mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
}

// =========================================
// 2. LIVE EVENT COUNTDOWN TIMER
// =========================================
// Counting down to 90 Days of Watching and Vigils (12th January 2027)
const targetDate = new Date("January 12, 2027 00:00:00");

// Example for a fixed date later:
// const targetDate = new Date("December 31, 2026 21:00:00");

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    if (distance <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}
// =========================================
// 3. SACRED WHISPERS: AUTO DAILY ROTATION & ARCHIVE
// =========================================
// Add new daily devotionals to the TOP of this list using YYYY-MM-DD format.
// Once a date passes midnight, it automatically moves into "Previous Sacred Whispers"!
const whispersData = [
    {
        number: "82",
        date: "2026-12-17", // Today's Date (YYYY-MM-DD)
        displayDate: "December 17, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 81",
        paragraphs: [
            "Brethren, GOD wants to use you. GOD wants to walk with you, yet not on your terms but on His. He knows the weight of glory that you need to bear for your assignment and He therefore has the prescription of the dealings you must endure.",
            "The dealings are supposed to break everything that will not allow GOD flow through a vessel. They are meant to bring self under subjugation.",
            "Sometimes the only dealing that will break your pride is an incident of shame. What will teach you empathy is hunger. Maybe what will teach you compassion is rejection. And perhaps the dealing that will teach you temperance is lack.",
            "If you meet a man that has gone through the dealings of GOD you'll hear statements like, \"Not my will but yours be done, I'm crucified with Christ, nevertheless I live, yet not I but Christ lives in me...\" Such are men that carry glory.",
            "There is no strong man like the one GOD has broken. The day Jacob was broken He  became Israel, a great nation. If GOD doesn't break you, you will be broken by the weight of your responsibilities. While God's breaking leads to glory, every other breaking only leads to destruction."
        ],
        takeaway: "Don't run away! When the LORD Jesus heard that Lazarus was sick unto death, He said, \"This sickness is not unto death but for the glory of GOD...\". Don't save yourself from that dealing, in the end your life will exude glory unto GOD.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "81",
        date: "2026-12-16", // Today's Date (YYYY-MM-DD)
        displayDate: "December 16, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 81",
        paragraphs: [
            "It is worth to recap the fact that living a glorious life is basically allowing GOD to express Himself through a vessel. The intensity with which we reflect GOD is proportional to the weight of glory we exude. When GOD wants to invest Himself to a man, He prescribes a kind of life that this man must live.",
            "The prescription for a glorious life is made up of <strong>CONSECRATIONS</strong>. A man that GOD will reveal Himself through cannot live anyhow. There are laws that govern his lifestyle and this differs from man to man based on what GOD wants to do with that man.",
            "For a man that will carry the glory of GOD, there are words he will never speak, places he will never go, companies he will never keep. Their dressing, eating and every aspect of their lives are governed by the Spirit of GOD. Some of the things are not categorically sin but that is what GOD has required of them, if they'll walk effectively with Him. They are called consecrations.",
            "In our generation we want to do everything our way and expect to manifest God's glory. A pastor listens comfortably to secular music, a sister dresses skimpily, an intercessor is a glutton and we expect to reveal GOD.",
            "Some of us, as long as we are not breaking any of the ten commandments we believe we are good to go meanwhile sometimes what will launch us into the glory realm is, \"go sell what you have, give to the poor and follow me\". You see we have many believers who live like pagans except that they go to church and they expect to reflect GOD."
        ],
        takeaway: "Men of glory are men of many consecrations. There are many laws that govern their lifestyle. Many don't like to be regulated and it's why in the apportionment of glory, they are excluded.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "80",
        date: "2026-12-15", // Today's Date (YYYY-MM-DD)
        displayDate: "December 15, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 80",
        paragraphs: [
            "The Preacher says in his Proverbs, <em>\"Iron sharpens Iron\"</em>. This proverb can only survive in the arrangement of <strong>UNITY</strong>. If an iron decides to separate itself from the rest then, even though it has potentials of shining bright and cutting deep, it will remain dull and blunt.",
            "It is written in Hebrews 10.25 <em>\"Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching\"</em>.  We are being reminded not to forsake <strong>ASSEMBLING TOGETHER</strong>. This is why we go to church. It is in assembling together that iron sharpens iron.",
            "Assembling together is an expression of <strong>UNITY</strong>. It is in these latter days that we see an upsurge of believers who despise gathering together. Many say things like, I don't need to go to church to serve GOD...I left church, I didn't leave GOD and such slogans.",
            "If you really didn't leave GOD then you will obey His Word. And His Word says, 'Don't forsake the assembly of brethren as it is the custom of others'. Forsaking gathering together puts one in the category of <strong>OTHERS</strong>. In other words you can't confidently claim that you left the church and didn't leave GOD. You actually left both.",
            "It is in gatherings that the prophetic instruction for your destiny is released. In gatherings your burdens are shouldered. The experiences of others save you from years of making mistakes. It is in the assembly of brethren that we draw strength to seek and serve GOD more."
        ],
        takeaway: "If we truly desire to experience the glory of GOD in our days then it is expedient that we go back to the fundamentals of <strong>UNITY</strong>.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "79",
        date: "2026-12-14", // Yesterday -> Automatically sits in Previous Sacred Whispers now
        displayDate: "December 14, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 79",
        paragraphs: [
            "When GOD had completed His work of creation, He looked at everything He had made and said that it was good. He however noted something that He said was not good—it was that man was <strong>ALONE</strong>. It is in regards to this that GOD created a woman so that man will not be <strong>ALONE</strong>.",
            "It is in this light that we know man was designed to be <strong>INTERDEPENDENT</strong>. If man was self-sufficient then he would have thought of himself as GOD. That is why to solve the problem of <strong>ALONENESS</strong>, GOD gave man a <strong>HELPER</strong>. This was to remind man that he needs help. He is not all-sufficient, he is not all-powerful, he is limited and so he needs help.",
            "Man was created in the image of GOD and in His likeness. When we look at how GOD works, we realize He doesn't work in <strong>ALONENESS</strong>. A clear example is in the book of Genesis where we see GOD saying, <em>\"Let US make man in OUR image and after OUR likeness...\"</em> This is one of many examples where we see GOD working with His counsel and not in isolation.",
            "When the Word of GOD became flesh in the person of the LORD Jesus Christ, we see this pattern of working together continue. While praying for the disciples, the LORD Jesus says to GOD the Father, <em>\"Let them (the disciples) be ONE as we are one...\"</em> In His teachings, the LORD also once emphasized that, <em>\"A house divided against itself cannot stand.\"</em>"
        ],
        takeaway: "GOD has drawn to us a pattern of walking in glory and that pattern is <strong>UNITY</strong>. If we forsake the <strong>UNITY</strong> of believers, then walking in glory in these latter days will be a high thing to contemplate.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "78",
        date: "2026-12-13",
        displayDate: "December 13, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 78",
        paragraphs: [
            "When GOD had completed His work of creation, He looked at everything He had made and said that it was good. He however noted something that He said was not good it was that man was ALONE. It is in regards to this that GOD created a woman so that man will not be ALONE.",

"It is in this light that we know man was designed to be <strong>INTERDEPENDENT</strong>. If man was self sufficient then he would have thought of himself as GOD. That is why to solve the problem of ALONENESS, GOD gave man a HELPER. This was to remind man that he needs help. He is not all sufficient, he is not all powerful, he is limited and so he needs help.",
"Man was created in the image of GOD and in His likeness. When we look at how GOD works, we realize He doesn't work in ALONENESS. A clear example is in the book of Genesis where we see GOD saying 'Let US make man in OUR image and after OUR likeness...'. This is one of many examples where we see GOD working with His counsel and not in isolation.",
"When the Word of GOD became flesh in the person of the LORD Jesus Christ, we see this pattern of working together continue. While praying for the disciples, the LORD Jesus says to GOD the Father, 'Let them(the disciples) be ONE as we are one...'. In His teachings, the LORD also once emphasized that, 'A house divided against itself cannot stand'."
        ],
        takeaway: "GOD has drawn to us a pattern of walking in glory and that pattern is UNITY. If we forsake the UNITY of believers, then walking in glory in these latter days will be an high thing to contemplate.",
        author: "© Seth Omusila N ✍🏻"
    }
];

function getLocalTodayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function renderSacredWhispers() {
    const badgeEl = document.getElementById('todayWhisperBadge');
    const dateEl = document.getElementById('whisperDate');
    const titleEl = document.getElementById('todayWhisperTitle');
    const bodyEl = document.getElementById('todayWhisperBody');
    const authorEl = document.getElementById('todayWhisperAuthor');
    const pastListEl = document.getElementById('pastWhispersList');

    if (!badgeEl || !titleEl || !bodyEl || !pastListEl) return;

    const todayStr = getLocalTodayString();

    // Filter out future-scheduled posts (date > today) and sort newest first
    const published = whispersData
        .filter(item => item.date <= todayStr)
        .sort((a, b) => b.date.localeCompare(a.date));

    if (published.length === 0) return;

    // 1. Featured Card = Most recent entry up to today
    const featured = published[0];
    const isToday = featured.date === todayStr;

    badgeEl.textContent = isToday
        ? `Today's Whisper • #${featured.number}`
        : `Latest Whisper • #${featured.number}`;
    dateEl.textContent = featured.displayDate;
    titleEl.textContent = featured.title;
    authorEl.textContent = featured.author;

    bodyEl.innerHTML = featured.paragraphs
        .map(p => `<p>${p}</p>`)
        .join('') +
        (featured.takeaway ? `<p class="devotional-takeaway">${featured.takeaway}</p>` : '');

    // 2. Archive List = All entries older than the featured one
    const archived = published.slice(1);

    if (archived.length === 0) {
        pastListEl.innerHTML = `<p class="archive-hint">Previous devotionals will appear here automatically after each day ends.</p>`;
        return;
    }

    pastListEl.innerHTML = archived.map(item => `
        <div class="archive-item">
            <button type="button" class="archive-toggle" aria-expanded="false">
                <span class="archive-title-group">
                    <span class="archive-num">#${item.number}</span>
                    <span class="archive-title">${item.title}</span>
                </span>
                <span class="archive-meta">
                    <small>${item.displayDate}</small>
                    <span class="archive-icon">+</span>
                </span>
            </button>
            <div class="archive-content">
                <div class="archive-inner">
                    ${item.paragraphs.map(p => `<p>${p}</p>`).join('')}
                    ${item.takeaway ? `<p><strong>Takeaway:</strong> ${item.takeaway}</p>` : ''}
                    <p class="archive-author">${item.author}</p>
                </div>
            </div>
        </div>
    `).join('');

    attachArchiveListeners();
}

function attachArchiveListeners() {
    const archiveToggles = document.querySelectorAll('.archive-toggle');

    archiveToggles.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.archive-item');
            const content = item.querySelector('.archive-content');
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.archive-item.open').forEach(openItem => {
                if (openItem !== item) {
                    openItem.classList.remove('open');
                    openItem.querySelector('.archive-toggle').setAttribute('aria-expanded', 'false');
                    openItem.querySelector('.archive-content').style.maxHeight = null;
                }
            });

            if (isOpen) {
                item.classList.remove('open');
                button.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            } else {
                item.classList.add('open');
                button.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

// Copy Today's Whisper to Share
const copyWhisperBtn = document.getElementById('copyWhisperBtn');
if (copyWhisperBtn) {
    copyWhisperBtn.addEventListener('click', () => {
        const title = document.getElementById('todayWhisperTitle')?.innerText || '';
        const paragraphs = Array.from(document.querySelectorAll('#todayWhisperBody p'))
            .map(p => p.innerText)
            .join('\n\n');
        const author = document.getElementById('todayWhisperAuthor')?.innerText || '';

        const shareText = `*SACRED WHISPERS — Servants of God Arena*\n\n*${title}*\n\n${paragraphs}\n\n${author}`;

        navigator.clipboard.writeText(shareText).then(() => {
            const originalText = copyWhisperBtn.textContent;
            copyWhisperBtn.textContent = 'Copied ✓';
            setTimeout(() => {
                copyWhisperBtn.textContent = originalText;
            }, 2500);
        });
    });
}

// Initialize Sacred Whispers on page load
renderSacredWhispers();
// Run immediately on load, then update every second
updateCountdown();
setInterval(updateCountdown, 1000);
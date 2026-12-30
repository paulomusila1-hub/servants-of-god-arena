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
// AUTHOR PORTRAITS FOR DOWNLOADS
// =========================================
const AUTHOR_IMAGES = {
    "Seth Omusila N": "images/seth-omusila.jpg",
    "Paul Omusila M": "images/paul-omusila.jpg",
    "Alfred Wabuko M": "images/alfred-wabuko.jpg",
    "Frank": "images/frank.jpg",
    "Charity Kadesa": "images/charity-kadesa.jpg",
    "Mishel Shapili": "images/mishel-shapili.jpg",
    "Litnerd": "images/litnerd.jpg"
};

function getAuthorCleanName(rawAuthor = "") {
    return rawAuthor.replace(/©|✍🏻|✍️/g, "").trim();
}

function getAuthorPhoto(rawAuthor = "") {
    const clean = getAuthorCleanName(rawAuthor);
    for (const key in AUTHOR_IMAGES) {
        if (clean.toLowerCase().includes(key.toLowerCase())) {
            return AUTHOR_IMAGES[key];
        }
    }
    return "images/default-author.jpg"; // Fallback image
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

function getLocalTodayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getSeriesName(item) {
    // Uses explicit series property if provided, otherwise strips trailing number from title
    if (item.series) return item.series.trim();
    return item.title.replace(/\s+\d+$/, '').trim();
}

const EPISODES_PER_PAGE = 5; // Change this to 5, 15, 20, etc. as you prefer

function buildEpisodeHTML(item) {
    const dataIdx = whispersData.indexOf(item);
    return `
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
                    <div class="archive-author-row">
                        <p class="archive-author">${item.author}</p>
                        <div class="whisper-export-actions">
                            <button type="button" onclick="exportWhisper(${dataIdx}, 'image')" title="Download as Image">Save Image</button>
                            <button type="button" onclick="exportWhisper(${dataIdx}, 'pdf')" title="Download as PDF">Save PDF</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
function exportWhisper(index, type) {
    const item = whispersData[index];
    if (!item) return;

    // Change 'authorImage' below if your data object uses a different key name
    const authorImgSrc =
    item.authorImage ||
    item.authorImg ||
    item.avatar ||
    getAuthorPhoto(item.author);

    if (type === 'image') {
    const renderCanvas = (imgObj = null) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const width = 1200;
        const outerPad = 48; // Space around the floating inner card
        const cardX = outerPad;
        const cardW = width - outerPad * 2;
        const cardPadX = 64;
        const cardPadTop = 58;
        const cardPadBottom = 46;
        const maxTextWidth = cardW - cardPadX * 2;

        // Helper: Rounded rectangle path
        function roundRect(x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }

        // Strip HTML tags to measure length accurately
        const plainText = (str) => {
            const tmp = document.createElement('div');
            tmp.innerHTML = str || '';
            return (tmp.textContent || tmp.innerText || '').trim();
        };

        const fullTextLength =
            plainText(item.title).length +
            item.paragraphs.map(plainText).join(' ').length +
            plainText(item.takeaway).length;

        const isLong = fullTextLength > 900;
        const isVeryLong = fullTextLength > 1500;

        const titleSize = isVeryLong ? 38 : isLong ? 42 : 46;
        const titleLineH = titleSize + 12;

        const bodySize = isVeryLong ? 22 : isLong ? 24 : 26;
        const bodyLineH = bodySize + 12;
        const paraGap = isVeryLong ? 14 : 18;

        const takeawaySize = isVeryLong ? 20 : 22;
        const takeawayLineH = takeawaySize + 11;

        function getFont(size, family, bold, italic) {
            const style = italic ? 'italic ' : '';
            const weight = bold ? 'bold ' : '';
            return `${style}${weight}${size}px ${family}`;
        }

        function parseStyledTokens(html, baseBold = false, baseItalic = false) {
            const container = document.createElement('div');
            container.innerHTML = html || '';
            const tokens = [];

            function walk(node, bold, italic) {
                if (node.nodeType === Node.TEXT_NODE) {
                    const parts = node.textContent.split(/(\s+)/);
                    parts.forEach(part => {
                        if (!part) return;
                        if (/^\s+$/.test(part)) {
                            tokens.push({ text: ' ', bold, italic, isSpace: true });
                        } else {
                            tokens.push({ text: part, bold, italic, isSpace: false });
                        }
                    });
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    const tag = node.tagName.toLowerCase();
                    if (tag === 'br') {
                        tokens.push({ isBreak: true });
                        return;
                    }
                    const nextBold = bold || tag === 'strong' || tag === 'b';
                    const nextItalic = italic || tag === 'em' || tag === 'i';
                    node.childNodes.forEach(child => walk(child, nextBold, nextItalic));
                }
            }

            container.childNodes.forEach(child => walk(child, baseBold, baseItalic));
            return tokens;
        }

        function wrapStyledText(html, size, family, maxWidth, baseBold = false, baseItalic = false) {
            const tokens = parseStyledTokens(html, baseBold, baseItalic);
            const lines = [];
            let currentLine = [];
            let currentWidth = 0;

            tokens.forEach(token => {
                if (token.isBreak) {
                    lines.push(currentLine);
                    currentLine = [];
                    currentWidth = 0;
                    return;
                }
                if (token.isSpace && currentLine.length === 0) return;

                ctx.font = getFont(size, family, token.bold, token.italic);
                const tokenWidth = ctx.measureText(token.text).width;

                if (!token.isSpace && currentWidth + tokenWidth > maxWidth && currentLine.length > 0) {
                    while (currentLine.length && currentLine[currentLine.length - 1].isSpace) {
                        currentLine.pop();
                    }
                    lines.push(currentLine);
                    currentLine = [token];
                    currentWidth = tokenWidth;
                } else {
                    currentLine.push(token);
                    currentWidth += tokenWidth;
                }
            });

            if (currentLine.length > 0) {
                while (currentLine.length && currentLine[currentLine.length - 1].isSpace) {
                    currentLine.pop();
                }
                lines.push(currentLine);
            }

            return lines;
        }

        function drawStyledLine(lineTokens, x, y, size, family) {
            let cursorX = x;
            lineTokens.forEach(token => {
                ctx.font = getFont(size, family, token.bold, token.italic);
                ctx.fillText(token.text, cursorX, y);
                cursorX += ctx.measureText(token.text).width;
            });
        }

        const titleLines = wrapStyledText(item.title, titleSize, 'Georgia, serif', maxTextWidth, true, false);
        const paragraphBlocks = item.paragraphs.map(p =>
            wrapStyledText(p, bodySize, 'system-ui, -apple-system, Segoe UI, sans-serif', maxTextWidth, false, false)
        );
        const takeawayLines = item.takeaway
            ? wrapStyledText(item.takeaway, takeawaySize, 'Georgia, serif', maxTextWidth - 48, true, true)
            : [];

        // Calculate dynamic height
        let innerHeight = 0;
        innerHeight += 54; // Pill badge + spacing
        innerHeight += titleLines.length * titleLineH + 20;
        innerHeight += 24; // Accent line + gap

        paragraphBlocks.forEach(lines => {
            innerHeight += lines.length * bodyLineH + paraGap;
        });

        if (takeawayLines.length) {
            innerHeight += takeawayLines.length * takeawayLineH + 56;
        }

        const footerHeight = 104;
        const cardH = Math.max(660, cardPadTop + innerHeight + footerHeight + cardPadBottom);
        const height = cardH + outerPad * 2;

        canvas.width = width;
        canvas.height = height;

        // ==========================================
        // 1. MODERN GRADIENT BACKGROUND + GLOW ORBS
        // ==========================================
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, '#0b192c');   // Deep midnight navy
        bgGrad.addColorStop(0.5, '#112947'); // Rich royal blue
        bgGrad.addColorStop(1, '#091526');   // Dark slate
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Soft glowing blue orb (top-left)
        const orb1 = ctx.createRadialGradient(140, 120, 20, 140, 120, 420);
        orb1.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
        orb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = orb1;
        ctx.fillRect(0, 0, width, height);

        // Soft glowing amber/gold orb (bottom-right)
        const orb2 = ctx.createRadialGradient(width - 120, height - 120, 20, width - 120, height - 120, 450);
        orb2.addColorStop(0, 'rgba(250, 204, 21, 0.20)');
        orb2.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = orb2;
        ctx.fillRect(0, 0, width, height);

        // ==========================================
        // 2. FLOATING ROUNDED INNER CARD
        // ==========================================
        const cardY = outerPad;
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 40;
        ctx.shadowOffsetY = 18;
        roundRect(cardX, cardY, cardW, cardH, 28);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();

        // Clip top gradient accent bar to card shape
        ctx.save();
        roundRect(cardX, cardY, cardW, cardH, 28);
        ctx.clip();
        const barGrad = ctx.createLinearGradient(cardX, 0, cardX + cardW, 0);
        barGrad.addColorStop(0, '#0ea5e9'); // Bright sky blue
        barGrad.addColorStop(0.55, '#38bdf8');
        barGrad.addColorStop(1, '#facc15'); // Vibrant gold
        ctx.fillStyle = barGrad;
        ctx.fillRect(cardX, cardY, cardW, 10);
        ctx.restore();

        // ==========================================
        // 3. CONTENT INSIDE THE CARD
        // ==========================================
        const startX = cardX + cardPadX;
        let y = cardY + cardPadTop;

        // Pill badge header
        const badgeText = `SACRED WHISPERS  •  #${item.number}`;
        ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
        const badgeW = ctx.measureText(badgeText).width + 32;
        roundRect(startX, y, badgeW, 34, 17);
        ctx.fillStyle = '#e0f2fe';
        ctx.fill();
        ctx.fillStyle = '#0369a1';
        ctx.fillText(badgeText, startX + 16, y + 22.5);

        // Date beside badge (right-aligned)
        ctx.fillStyle = '#64748b';
        ctx.font = '600 17px system-ui, -apple-system, sans-serif';
        const dateText = item.displayDate.toUpperCase();
        const dateW = ctx.measureText(dateText).width;
        ctx.fillText(dateText, cardX + cardW - cardPadX - dateW, y + 23);

        y += 62;

        // Title
        ctx.fillStyle = '#0f172a';
        titleLines.forEach(line => {
            drawStyledLine(line, startX, y + titleSize * 0.85, titleSize, 'Georgia, serif');
            y += titleLineH;
        });

        // Short gradient accent bar under title
        y += 10;
        const accentGrad = ctx.createLinearGradient(startX, 0, startX + 110, 0);
        accentGrad.addColorStop(0, '#0ea5e9');
        accentGrad.addColorStop(1, '#facc15');
        roundRect(startX, y, 110, 5, 3);
        ctx.fillStyle = accentGrad;
        ctx.fill();
        y += 32;

        // Body Paragraphs
        ctx.fillStyle = '#334155';
        paragraphBlocks.forEach(lines => {
            lines.forEach(line => {
                drawStyledLine(
                    line,
                    startX,
                    y + bodySize * 0.85,
                    bodySize,
                    'system-ui, -apple-system, Segoe UI, sans-serif'
                );
                y += bodyLineH;
            });
            y += paraGap;
        });

        // Modern Takeaway Callout Box
        if (takeawayLines.length) {
            y += 6;
            const boxPadY = 18;
            const boxHeight = takeawayLines.length * takeawayLineH + boxPadY * 2;
            roundRect(startX, y, maxTextWidth, boxHeight, 14);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Left accent bar inside takeaway box
            roundRect(startX, y, 6, boxHeight, 3);
            ctx.fillStyle = '#0ea5e9';
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            let ty = y + boxPadY + takeawaySize * 0.85;
            takeawayLines.forEach(line => {
                drawStyledLine(line, startX + 26, ty, takeawaySize, 'Georgia, serif');
                ty += takeawayLineH;
            });
            y += boxHeight + 24;
        }

        // ==========================================
        // 4. FOOTER & MODERN GRADIENT-FRAMED AVATAR
        // ==========================================
        const footerTopY = cardY + cardH - cardPadBottom - 70;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(startX, footerTopY - 20);
        ctx.lineTo(cardX + cardW - cardPadX, footerTopY - 20);
        ctx.stroke();

        const avatarSize = 68;
        const footerCenterY = footerTopY + avatarSize / 2;
        let textStartX = startX;

        if (imgObj) {
            const avatarCX = startX + avatarSize / 2;
            const avatarCY = footerCenterY;

            // Outer gradient ring halo
            ctx.save();
            ctx.shadowColor = 'rgba(14, 165, 233, 0.25)';
            ctx.shadowBlur = 14;
            const ringGrad = ctx.createLinearGradient(
                startX, footerTopY, startX + avatarSize, footerTopY + avatarSize
            );
            ringGrad.addColorStop(0, '#0ea5e9');
            ringGrad.addColorStop(1, '#facc15');
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 + 4, 0, Math.PI * 2);
            ctx.fillStyle = ringGrad;
            ctx.fill();
            ctx.restore();

            // Thin white inner gap ring
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 + 1.5, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            // Circular photo crop
            ctx.save();
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 - 1, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            const scale = Math.max(avatarSize / imgObj.width, avatarSize / imgObj.height);
            const drawW = imgObj.width * scale;
            const drawH = imgObj.height * scale;
            const drawX = startX + (avatarSize - drawW) / 2;
            const drawY = footerTopY + (avatarSize - drawH) / 2;
            ctx.drawImage(imgObj, drawX, drawY, drawW, drawH);
            ctx.restore();

            textStartX = startX + avatarSize + 20;
        }

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
        ctx.fillText(plainText(item.author), textStartX, footerCenterY - 3);

        ctx.fillStyle = '#0369a1';
        ctx.font = '600 16px system-ui, -apple-system, sans-serif';
        ctx.fillText('Servants of God Arena', textStartX, footerCenterY + 21);

        // Download PNG
        if (type === 'pdf') {
    const { jsPDF } = window.jspdf;
    // Match PDF page dimensions to the canvas aspect ratio so nothing gets cut off
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
        orientation: height > width ? 'portrait' : 'landscape',
        unit: 'px',
        format: [width, height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    pdf.save(`Sacred-Whisper-${item.number}.pdf`);
} else {
    // Download PNG
    const link = document.createElement('a');
    link.download = `Sacred-Whisper-${item.number}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}
    };

    if (authorImgSrc) {
        const img = new Image();
        img.onload = () => renderCanvas(img);
        img.onerror = () => {
            console.warn('Could not load author image for export:', authorImgSrc);
            renderCanvas(null);
        };
        img.src = authorImgSrc;
    } else {
        renderCanvas(null);
    }
}
 if (type === 'pdf') {
    const generatePDF = (imgObj = null) => {
        const { jsPDF } = window.jspdf;

        const pageW = 210; // Standard A4 width (mm)
        const marginX = 20;
        const maxW = pageW - marginX * 2;
        const lineHeight = 5.0;

        // Strip HTML tags for clean PDF text
        const plainText = (str) => {
            const tmp = document.createElement('div');
            tmp.innerHTML = str || '';
            return (tmp.textContent || tmp.innerText || '').trim();
        };

        // 1. Measure text first using a temporary jsPDF instance
        const measureDoc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        measureDoc.setFont('times', 'bold');
        measureDoc.setFontSize(20);
        const titleLines = measureDoc.splitTextToSize(plainText(item.title), maxW);

        measureDoc.setFont('times', 'normal');
        measureDoc.setFontSize(11);
        const paraBlocks = item.paragraphs
            .map(p => plainText(p).trim())
            .filter(Boolean)
            .map(cleanP => measureDoc.splitTextToSize(cleanP, maxW));

        let tLines = [];
        let takeawayBoxH = 0;
        if (item.takeaway) {
            const cleanTakeaway = plainText(item.takeaway).trim();
            measureDoc.setFont('times', 'italic');
            measureDoc.setFontSize(10.5);
            tLines = measureDoc.splitTextToSize(`"${cleanTakeaway}"`, maxW - 14);
            takeawayBoxH = tLines.length * 5 + 8;
        }

        // 2. Calculate the exact total height needed
        let totalH = 22; // Top margin + header metadata
        totalH += 12;    // Space before title
        totalH += titleLines.length * 7.5 + 2; // Title
        totalH += 7;     // Divider + gap

        paraBlocks.forEach(lines => {
            totalH += lines.length * lineHeight + 2.5;
        });

        if (tLines.length) {
            totalH += 2 + takeawayBoxH + 6;
        }

        totalH += 34; // Space for author footer + bottom margin

        // Fit tightly to content (minimum 110mm so very short whispers still look balanced)
        const pageH = Math.max(110, totalH);

        // 3. Create the actual PDF with the dynamic height
        const doc = new jsPDF({
            orientation: pageH >= pageW ? 'portrait' : 'landscape',
            unit: 'mm',
            format: [pageW, pageH]
        });

        let y = 0;

        // Top editorial accent bar (Light blue + Gold)
        doc.setFillColor(14, 165, 233);
        doc.rect(0, 0, pageW * 0.72, 4, 'F');
        doc.setFillColor(250, 204, 21);
        doc.rect(pageW * 0.72, 0, pageW * 0.28, 4, 'F');

        y = 22;

        // Document Header / Metadata
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(3, 105, 161);
        doc.text(`SACRED WHISPERS  •  #${item.number}`, marginX, y);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        doc.text(item.displayDate.toUpperCase(), pageW - marginX, y, { align: 'right' });

        y += 12;

        // Title (Classic Serif)
        doc.setFont('times', 'bold');
        doc.setFontSize(20);
        doc.setTextColor(15, 23, 42);
        doc.text(titleLines, marginX, y);
        y += titleLines.length * 7.5 + 2;

        // Subtle divider under title
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.5);
        doc.line(marginX, y, pageW - marginX, y);
        y += 7;

        // Body Paragraphs
        doc.setFont('times', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(51, 65, 85);
        paraBlocks.forEach(lines => {
            doc.text(lines, marginX, y);
            y += lines.length * lineHeight + 2.5;
        });

        // Takeaway Callout Box
        if (tLines.length) {
            y += 2;
            doc.setFillColor(248, 250, 252);
            doc.setDrawColor(226, 232, 240);
            doc.roundedRect(marginX, y, maxW, takeawayBoxH, 2, 2, 'FD');

            // Left accent stripe
            doc.setFillColor(14, 165, 233);
            doc.rect(marginX, y, 1.8, takeawayBoxH, 'F');

            doc.setFont('times', 'italic');
            doc.setFontSize(10.5);
            doc.setTextColor(15, 23, 42);
            doc.text(tLines, marginX + 7, y + 6.5);
            y += takeawayBoxH + 6;
        }

        // Author Footer anchored cleanly to the bottom of the fitted page
        const footerY = pageH - 28;
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.4);
        doc.line(marginX, footerY - 6, pageW - marginX, footerY - 6);

        let textX = marginX;

        if (imgObj) {
            const size = 180;
            const c = document.createElement('canvas');
            c.width = size;
            c.height = size;
            const cctx = c.getContext('2d');
            cctx.beginPath();
            cctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
            cctx.closePath();
            cctx.clip();

            const scale = Math.max(size / imgObj.width, size / imgObj.height);
            const dw = imgObj.width * scale;
            const dh = imgObj.height * scale;
            cctx.drawImage(imgObj, (size - dw) / 2, (size - dh) / 2, dw, dh);

            doc.addImage(c.toDataURL('image/png'), 'PNG', marginX, footerY, 16, 16);
            textX = marginX + 21;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        // Remove emojis and non-ASCII symbols that jsPDF's built-in fonts cannot render
const cleanAuthor = plainText(item.author)
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '') // keeps standard letters, numbers, punctuation, and ©
    .replace(/\s+/g, ' ')
    .trim();

doc.text(cleanAuthor, textX, footerY + 6.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(3, 105, 161);
        doc.text('Servants of God Arena', textX, footerY + 12);

        // Save dynamically sized PDF
        doc.save(`Sacred-Whisper-${item.number}.pdf`);
    };

    if (authorImgSrc) {
        const img = new Image();
        img.onload = () => generatePDF(img);
        img.onerror = () => generatePDF(null);
        img.src = authorImgSrc;
    } else {
        generatePDF(null);
    }
}
}
function renderSacredWhispers(searchQuery = '') {
    const badgeEl = document.getElementById('todayWhisperBadge');
    const dateEl = document.getElementById('whisperDate');
    const titleEl = document.getElementById('todayWhisperTitle');
    const bodyEl = document.getElementById('todayWhisperBody');
    const authorEl = document.getElementById('todayWhisperAuthor');
    const pastListEl = document.getElementById('pastWhispersList');
    const countEl = document.getElementById('searchResultCount');
    const clearBtn = document.getElementById('whisperClearBtn');

    if (!badgeEl || !titleEl || !bodyEl || !pastListEl) return;

    const todayStr = getLocalTodayString();

    const published = whispersData
        .filter(item => item.date <= todayStr)
        .sort((a, b) => b.date.localeCompare(a.date));

    if (published.length === 0) return;

    // 1. Featured Card
    const featured = published[0];
    const isToday = featured.date === todayStr;
    const featuredIdx = whispersData.indexOf(featured);

    badgeEl.textContent = isToday
        ? `Today's Whisper • #${featured.number}`
        : `Latest Whisper • #${featured.number}`;
    dateEl.textContent = featured.displayDate;
    titleEl.textContent = featured.title;

    // Author name + subtle export buttons
    authorEl.innerHTML = `
        <span>${featured.author}</span>
        <div class="whisper-export-actions">
            <button type="button" onclick="exportWhisper(${featuredIdx}, 'image')" title="Download as Image">Save Image</button>
            <button type="button" onclick="exportWhisper(${featuredIdx}, 'pdf')" title="Download as PDF">Save PDF</button>
        </div>
    `;

    bodyEl.innerHTML = featured.paragraphs
        .map(p => `<p>${p}</p>`)
        .join('') +
        (featured.takeaway ? `<p class="devotional-takeaway">${featured.takeaway}</p>` : '');

    // 2. Archive Filtering
    let archived = published.slice(1);
    const query = searchQuery.trim().toLowerCase();

    if (query) {
        archived = archived.filter(item => {
            const seriesName = getSeriesName(item).toLowerCase();
            const fullText = [
                item.number,
                item.title,
                item.displayDate,
                seriesName,
                item.takeaway || '',
                ...item.paragraphs
            ].join(' ').toLowerCase();
            return fullText.includes(query);
        });

        if (countEl) {
            countEl.hidden = false;
            countEl.textContent = `Showing ${archived.length} result${archived.length === 1 ? '' : 's'} for "${searchQuery.trim()}"`;
        }
        if (clearBtn) clearBtn.hidden = false;
    } else {
        if (countEl) countEl.hidden = true;
        if (clearBtn) clearBtn.hidden = true;
    }

    if (archived.length === 0) {
        pastListEl.innerHTML = query
            ? `<p class="archive-hint">No whispers matched "<strong>${searchQuery.trim()}</strong>". Try a different keyword or series name.</p>`
            : `<p class="archive-hint">Previous devotionals will appear here automatically after each day ends.</p>`;
        return;
    }

    // 3. Group by Series
    const seriesMap = new Map();
    archived.forEach(item => {
        const seriesName = getSeriesName(item);
        if (!seriesMap.has(seriesName)) {
            seriesMap.set(seriesName, []);
        }
        seriesMap.get(seriesName).push(item);
    });

    // Save map so the "Load More" buttons can pull the next batch
    window.currentSeriesMap = seriesMap;

    // 4. Render Series Dropdowns with initial batch
    let html = '';
    let seriesIndex = 0;

    seriesMap.forEach((items, seriesName) => {
        const isSearching = Boolean(query);
        const visibleItems = isSearching ? items : items.slice(0, EPISODES_PER_PAGE);
        const remaining = items.length - visibleItems.length;
        html += `
            <div class="series-group ${isSearching ? 'open' : ''}" data-series-name="${encodeURIComponent(seriesName)}" data-loaded="${visibleItems.length}">
                <button type="button" class="series-toggle" aria-expanded="${isSearching}">
                    <span class="series-title-group">
                        <span class="series-name">${seriesName}</span>
                        <span class="series-count">${items.length} episode${items.length === 1 ? '' : 's'}</span>
                    </span>
                    <span class="series-chevron">▾</span>
                </button>
                <div class="series-content" style="${isSearching ? 'display: block;' : ''}">
                    <div class="series-items-list">
                        ${visibleItems.map(buildEpisodeHTML).join('')}
                    </div>
                    ${remaining > 0 ? `
                        <button type="button" class="load-more-btn">
                            Load More (${remaining} remaining)
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        seriesIndex++;
    });

    pastListEl.innerHTML = html;
    attachArchiveListeners();
}

function attachEpisodeToggleListener(button) {
    button.addEventListener('click', () => {
        const item = button.closest('.archive-item');
        const content = item.querySelector('.archive-content');
        const isOpen = item.classList.contains('open');

        // Close other open whispers inside the same series
        const parentSeries = item.closest('.series-content');
        parentSeries.querySelectorAll('.archive-item.open').forEach(openItem => {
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
}

function attachArchiveListeners() {
    // Series Dropdown Toggles
    document.querySelectorAll('.series-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const group = button.closest('.series-group');
            const content = group.querySelector('.series-content');
            const isOpen = group.classList.contains('open');

            if (isOpen) {
                group.classList.remove('open');
                button.setAttribute('aria-expanded', 'false');
                content.style.display = 'none';
            } else {
                group.classList.add('open');
                button.setAttribute('aria-expanded', 'true');
                content.style.display = 'block';
            }
        });
    });

    // Individual Whisper Accordion Toggles
    document.querySelectorAll('.archive-toggle').forEach(attachEpisodeToggleListener);

    // Load More Buttons
    document.querySelectorAll('.load-more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const group = btn.closest('.series-group');
            const seriesName = decodeURIComponent(group.dataset.seriesName);
            const items = window.currentSeriesMap?.get(seriesName) || [];
            const currentlyLoaded = parseInt(group.dataset.loaded, 10) || 0;
            const nextBatch = items.slice(currentlyLoaded, currentlyLoaded + EPISODES_PER_PAGE);

            const listContainer = group.querySelector('.series-items-list');
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = nextBatch.map(buildEpisodeHTML).join('');

            // Append new items and attach accordion listeners only to the new ones
            Array.from(tempDiv.children).forEach(newItem => {
                listContainer.appendChild(newItem);
                attachEpisodeToggleListener(newItem.querySelector('.archive-toggle'));
            });

            const newLoadedCount = currentlyLoaded + nextBatch.length;
            group.dataset.loaded = newLoadedCount;

            const remaining = items.length - newLoadedCount;
            if (remaining > 0) {
                btn.textContent = `Load More (${remaining} remaining)`;
            } else {
                btn.remove(); // Hide button once all episodes in this series are shown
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
        // Grab only the author name span so button labels aren't copied into WhatsApp
        const author = document.querySelector('#todayWhisperAuthor span')?.innerText
            || document.getElementById('todayWhisperAuthor')?.innerText
            || '';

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

// =========================================
// SEARCH & CLEAR LISTENERS
// =========================================
const whisperSearchInput = document.getElementById('whisperSearchInput');
const whisperClearBtn = document.getElementById('whisperClearBtn');

if (whisperSearchInput) {
    whisperSearchInput.addEventListener('input', (e) => {
        renderSacredWhispers(e.target.value);
    });
}

if (whisperClearBtn) {
    whisperClearBtn.addEventListener('click', () => {
        if (whisperSearchInput) {
            whisperSearchInput.value = '';
            whisperSearchInput.focus();
        }
        renderSacredWhispers('');
    });
}

// Initialize Sacred Whispers on page load
renderSacredWhispers();
// Run immediately on load, then update every second
updateCountdown();
setInterval(updateCountdown, 1000);
document.addEventListener("DOMContentLoaded",()=>{
    
    const container = document.querySelector("#container");
    let size = 16;

    const btn = document.querySelector('#size');
    const clear = document.querySelector('#clear');
    const gridToggle = document.getElementById('gridToggle');

    btn.addEventListener("click", ()=>{
        const input = prompt('Enter number of squares per side', String(size));

        if (input==null) {
            return;
        }

        const n = parseInt(input,10);
        if (!Number.isFinite(n) || n<1 || n>100) {
            alert("Please enter a number between 1 and 100");
            return;
        }

        size = n;
        buildGrid(size);
    });

    clear.addEventListener("click", ()=>{
        container.querySelectorAll(".cell").forEach(cell=>{
            cell.style.backgroundColor = '';
            delete cell.dataset.shade;
        });
    });

    gridToggle.addEventListener('change', () => {
        container.classList.toggle("hide-grid", !gridToggle.checked);
    });

    buildGrid(size);

    let isDrawing = false;

    // start drawing only when mouse is pressed on the grid
    container.addEventListener('mousedown', (event) => {
        if (!event.target.classList.contains('cell')) return;
        isDrawing = true;
        paintCell(event.target);
    });

    // keep drawing while moving over cells with mouse pressed
    container.addEventListener('mouseover', (event) => {
        if (!isDrawing) return;
        if (!event.target.classList.contains('cell')) return;
        paintCell(event.target);
    });

    // stop drawing when mouse is released anywhere on the page
    document.addEventListener('mouseup', () => { isDrawing = false; });

    // touch start: begin drawing if finger starts on a cell
    container.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const el = document.elementFromPoint(t.clientX, t.clientY);
    if (el && el.classList.contains('cell')) {
        isDrawing = true;
        paintCell(el);
        e.preventDefault();
    }
    }, { passive: false });

    // touch move: continue drawing as finger moves across cells
    container.addEventListener('touchmove', (e) => {
    if (!isDrawing) return;
    const t = e.touches[0];
    const el = document.elementFromPoint(t.clientX, t.clientY);
    if (el && el.classList.contains('cell')) {
        paintCell(el);
        e.preventDefault();
    }
    }, { passive: false });

    // touch end/cancel: stop drawing
    container.addEventListener('touchend', () => { isDrawing = false; });
    container.addEventListener('touchcancel', () => { isDrawing = false; });


    /* Code for color palette */

    const paletteEl = document.getElementById('palette');
    const colors = ['crimson','black','royalblue','seagreen','#ff9800','#6a1b9a','#aaaaaa','#ffd54f','#ef5350','#26c6da'];
    let currentColor = 'crimson';
    let mode = 'color';

    // build swatches
    colors.forEach((c, idx) => {
        const s = document.createElement('div');
        s.className = 'swatch' + (idx === 0 ? ' active' : '');
        s.style.backgroundColor = c;
        s.dataset.color = c;
        s.addEventListener('click', () => {
            currentColor = c;
            paletteEl.querySelectorAll('.swatch.active').forEach(el => el.classList.remove('active'));
            s.classList.add('active');

            mode = 'color';
            colorBtn.classList.add('active');
            shadeBtn.classList.remove('active');
        });
        paletteEl.appendChild(s);
    });

    // Custom color swatch
    const custom = document.createElement('div');
    custom.className = 'swatch custom';
    custom.title = 'Pick a custom color';

    const picker = document.createElement('input');
    picker.type = 'color';
    picker.value = '#ff0000';

    custom.appendChild(picker);
    paletteEl.appendChild(custom);

    custom.addEventListener('click', () => {
        picker.click();
    });

    picker.addEventListener('change', () => {
        
        const c = picker.value;
        //custom.style.backgroundImage = 'none';
        custom.style.setProperty('--swatch-fill', c);
        //custom.style.backgroundColor = c;

        currentColor = c;
        paletteEl.querySelectorAll('.swatch.active')
            .forEach(el => el.classList.remove('active'));
        custom.classList.add('active');

        mode = 'color';
        colorBtn.classList.add('active');
        shadeBtn.classList.remove('active');

    });

    // Eraser swatch
    const eraser = document.createElement('div');
    eraser.className = 'swatch eraser';
    eraser.title = 'Eraser (paint back to white)';

    eraser.addEventListener('click', () => {
    mode = 'eraser';
    paletteEl.querySelectorAll('.swatch.active').forEach(el => el.classList.remove('active'));
    eraser.classList.add('active');

    colorBtn.classList.remove('active');
    shadeBtn.classList.remove('active');
    });

    paletteEl.prepend(eraser);

    /* Modes */
    const colorBtn = document.querySelector('#colorMode');
    const shadeBtn = document.querySelector('#shadeMode');

    colorBtn.classList.add('active');

    colorBtn.addEventListener('click', () => {
        mode = 'color';
        colorBtn.classList.add('active');
        shadeBtn.classList.remove('active');
    });

    shadeBtn.addEventListener('click', () => {
        mode = 'shade';
        shadeBtn.classList.add('active');
        colorBtn.classList.remove('active');
    });


    /* Export PNG */
    const exportBtn = document.querySelector('#export');

    exportBtn.addEventListener('click', () => {
        const N = parseInt(getComputedStyle(container).getPropertyValue('--cells-per-row'), 10);
        const W = container.clientWidth;
        const H = container.clientHeight;
        const cw = W / N;
        const ch = H / N;

        const SCALE = 2;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(W * SCALE);;
        canvas.height = Math.round(H * SCALE);;
        const ctx = canvas.getContext('2d');

        ctx.scale(SCALE, SCALE);

        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, W, H);

        const cells = Array.from(container.querySelectorAll('.cell'));
        cells.forEach((cell, i) => {
            const row = Math.floor(i / N);
            const col = i % N;
            const color = getComputedStyle(cell).backgroundColor;
            ctx.fillStyle = color;
            ctx.fillRect(Math.floor(col * cw), Math.floor(row * ch), Math.ceil(cw), Math.ceil(ch));
        });

        // download
        const link = document.createElement('a');
        link.download = `sketch-${N}x${N}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    });



    /* Functions */

    function buildGrid(n) {
        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }
        container.style.setProperty('--cells-per-row',n);

        for(let i=0; i<n*n; i++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            container.appendChild(cell);
        }
    }

    function paintCell(cell) {
        if (mode==="color") {
            cell.style.backgroundColor = currentColor;
            delete cell.dataset.shade;
        }
        else if (mode === "shade") {
            const target = hexToRgb(currentColor);
            let current = parseFloat(cell.dataset.shade);
            if (!Number.isFinite(current)) {
                const bg = getComputedStyle(cell).backgroundColor;
                const nums = (bg.match(/\d+(\.\d+)?/g) || []).map(Number);

                if (nums.length >= 3) {
                    const [r, g, b, a = 1] = nums;
                    const rgb = `${r},${g},${b}`;
                    if (rgb === target) {
                        current = a;
                    } 
                    else if (r === 255 && g === 255 && b === 255) {
                        current = 0;
                    }
                    else {
                        current = 1;
                    }
                }
                else {
                    current = 0;
                }
            }
            const next = Math.min(current + 0.1, 1);
            if (next > current) {
                cell.dataset.shade = next;
                cell.style.backgroundColor = `rgba(${target}, ${next})`;
            }
        }
        else if (mode === 'eraser') {
            cell.style.backgroundColor = '';
            delete cell.dataset.shade;
        }
    }
    
    function hexToRgb(color) {
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.fillStyle = color;
        const v = ctx.fillStyle;

        if (v.startsWith('#')) {
            let hex = v.slice(1);
            if (hex.length === 3) {
            hex = hex.split('').map(ch => ch + ch).join('');
            }
            const r = parseInt(hex.slice(0, 2), 16);
            const g = parseInt(hex.slice(2, 4), 16);
            const b = parseInt(hex.slice(4, 6), 16);
            return `${r},${g},${b}`;
        }

        if (v.startsWith('rgb')) {
            return v.match(/\d+/g).slice(0, 3).join(',');
        }

        return '0,0,0';
    }


});
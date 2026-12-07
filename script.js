document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. GLOBAL: PRELOADER, CURSOR, SCROLL
       ========================================= */

    // --- PRELOADER ---
    const loader = document.getElementById('preloader');
    if (loader) {
        const bar = document.getElementById('loaderBar');
        const text = document.getElementById('loaderText');
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                text.innerHTML = "100%";
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => { loader.style.display = 'none'; }, 500);
                }, 500);
            } else {
                width++; 
                bar.style.width = width + '%';
                text.innerHTML = width + '%';
            }
        }, 15);
    }

    // --- CUSTOM CURSOR ---
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    
    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", function(e) {
            const posX = e.clientX;
            const posY = e.clientY;
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });
    }

    // --- SCROLL PROGRESS BAR ---
    const progressBar = document.getElementById("progressBar");
    if (progressBar) {
        window.onscroll = function() {
            let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            let scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
            revealOnScroll(); // Trigger animasi reveal
        };
    }

    // --- REVEAL ANIMATION SYSTEM ---
    function revealOnScroll() {
        var reveals = document.querySelectorAll(".reveal");
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = reveals[i].getBoundingClientRect().top;
            var elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
                
                // Trigger Counter (Index Page)
                const counter = reveals[i].querySelector('#counter-num');
                if(counter && counter.innerText == "0") {
                    animateCounter(counter);
                }

                // Trigger Chart (Background Page)
                const lineChart = document.getElementById('lineChartBox');
                if(lineChart && reveals[i].id === 'dataSection') {
                     lineChart.classList.add('active');
                     const pieChart = document.getElementById('myPieChart');
                     if(pieChart) {
                        pieChart.style.background = `conic-gradient(var(--neon-green) 0% 60%, var(--neon-pink) 60% 80%, #fff 80% 90%, #444 90% 100%)`;
                     }
                }
            }
        }
    }

    function animateCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const speed = 200;
        const updateCount = () => {
            const count = +counterElement.innerText;
            const inc = target / speed * 10;
            if (count < target) {
                counterElement.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 50);
            } else {
                counterElement.innerText = target;
            }
        };
        updateCount();
    }

    /* =========================================
       2. HALAMAN INDEX: TYPEWRITER
       ========================================= */
    const typeWriterElement = document.getElementById("typewriter");
    if (typeWriterElement) {
        const textToType = "SAAT HUTAN HILANG, KRISIS PANGAN DATANG.";
        let i = 0;
        function typeWriter() {
            if (i < textToType.length) {
                typeWriterElement.innerHTML += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                typeWriterElement.classList.add("typing-cursor");
            }
        }
        setTimeout(typeWriter, 1000);
    }

    /* =========================================
       3. HALAMAN IMPACT: SLIDER, CHART, SENSOR
       ========================================= */
    // Slider
    const sliderBox = document.getElementById('sliderBox');
    if (sliderBox) {
        const overlay = document.getElementById('sliderOverlay');
        const handle = document.getElementById('sliderHandle');

        function moveSlider(x) {
            const rect = sliderBox.getBoundingClientRect();
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;
            overlay.style.width = x + 'px';
            handle.style.left = x + 'px';
        }
        sliderBox.addEventListener('mousemove', (e) => {
            const rect = sliderBox.getBoundingClientRect();
            moveSlider(e.clientX - rect.left);
        });
        sliderBox.addEventListener('touchmove', (e) => {
            const rect = sliderBox.getBoundingClientRect();
            moveSlider(e.touches[0].clientX - rect.left);
        });
    }

    // Chart Tumbuh (Impact)
    const dataTrigger = document.getElementById('dataTrigger');
    if(dataTrigger) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    const bars = document.querySelectorAll('.chart-column');
                    bars.forEach(bar => {
                        bar.style.height = bar.getAttribute('data-height');
                    });
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(dataTrigger);
    }

    // Live Sensor Simulation
    const sensorDisplay = document.getElementById('liveSensor');
    if(sensorDisplay) {
        setInterval(() => {
            const baseValue = 850;
            const randomFluctuation = Math.floor(Math.random() * 10) - 5; 
            const finalVal = baseValue + randomFluctuation;
            sensorDisplay.innerText = finalVal;
            sensorDisplay.style.color = randomFluctuation > 0 ? "#ff2a00" : "#8d6e63";
        }, 800);
    }

    /* =========================================
       4. HALAMAN SOLUTIONS: INCOME CHART & FORM
       ========================================= */
    // Income Chart Animation (VS Mode)
    const statsTrigger = document.getElementById('statsTrigger');
    if (statsTrigger) {
        const runNumberAnimation = () => {
            const counters = document.querySelectorAll('.count-up');
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-val');
                const speed = 50;
                const updateCount = () => {
                    const count = +counter.innerText;
                    const inc = target / speed;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runNumberAnimation();
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(statsTrigger);
    }

    // Form Simulasi
    const supportForm = document.getElementById('supportForm');
    if(supportForm) {
        supportForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const btn = this.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = "SENDING DATA...";
            btn.style.background = "#fff";
            btn.style.color = "#000";

            setTimeout(() => {
                alert("ACCESS GRANTED. Pesan dukungan Anda telah terkirim ke database server.");
                btn.innerText = "TERKIRIM ✓";
                btn.style.background = "var(--neon-green)";
                this.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = "transparent";
                    btn.style.color = "var(--neon-green)";
                }, 3000);
            }, 1500);
        });
    }

}); // END DOMContentLoaded

/* =========================================
   5. HALAMAN MAP: GLOBAL FUNCTIONS
   ========================================= */
// Fungsi ini harus di luar DOMContentLoaded agar bisa diakses onclick di HTML
const dataSumatra = {
    'ACEH': { poverty: 14.45, stunting: 31.2, desc: "Wilayah dengan dana otsus besar namun kemiskinan tetap tinggi akibat konflik agraria.", status: "CRITICAL" },
    'SUMUT': { poverty: 8.15, stunting: 21.1, desc: "Ekspansi sawit di Langkat & Mandailing Natal menggerus lahan tani pangan.", status: "WARNING" },
    'RIAU': { poverty: 6.84, stunting: 17.0, desc: "Pendapatan daerah tinggi dari minyak/sawit, tapi ketimpangan lahan sangat ekstrem.", status: "ALERT" },
    'SUMBAR': { poverty: 5.92, stunting: 23.3, desc: "Masih memiliki adat yang kuat menjaga hutan, namun pertambangan mulai mengancam.", status: "STABLE" },
    'JAMBI': { poverty: 7.58, stunting: 18.0, desc: "Alih fungsi lahan gambut menjadi kebun sawit menyebabkan hilangnya sumber ikan.", status: "WARNING" },
    'BENGKULU': { poverty: 14.04, stunting: 22.1, desc: "Hutan lindung tergerus tambang batu bara, memiskinkan petani di sekitarnya.", status: "CRITICAL" },
    'SUMSEL': { poverty: 11.78, stunting: 18.6, desc: "Kebakaran hutan tahunan (Asap) berdampak pada kesehatan dan ekonomi warga.", status: "WARNING" },
    'LAMPUNG': { poverty: 11.11, stunting: 15.2, desc: "Konflik gajah vs manusia tinggi karena habitat gajah diubah jadi kebun.", status: "WARNING" }
};

let currentMode = 'poverty';

// Fungsi Switch Mode (Poverty vs Stunting)
window.setMode = function(mode) {
    currentMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    // Cari tombol yang diklik (logic sederhana)
    const btns = document.querySelectorAll('.mode-btn');
    if(mode === 'poverty') btns[0].classList.add('active');
    else btns[1].classList.add('active');
    
    updateMapColors();
}

// Fungsi Update Warna Peta SVG
window.updateMapColors = function() {
    for (const [key, value] of Object.entries(dataSumatra)) {
        const element = document.getElementById(key);
        if (element) {
            let val = (currentMode === 'poverty') ? value.poverty : value.stunting;
            if (val > 20) element.style.fill = '#ff2a00';
            else if (val > 10) element.style.fill = '#bf8b2e';
            else element.style.fill = '#225500';
        }
    }
}

// Fungsi Hover Peta
window.hoverProv = function(provId) {
    const data = dataSumatra[provId];
    if (!data) return;

    let val = (currentMode === 'poverty') ? data.poverty : data.stunting;
    let label = (currentMode === 'poverty') ? "TINGKAT KEMISKINAN" : "ANGKA STUNTING";

    const dName = document.getElementById('disp-name');
    if(dName) {
        dName.innerText = provId;
        document.getElementById('disp-label').innerText = label;
        document.getElementById('disp-value').innerText = val + "%";
        document.getElementById('disp-desc').innerText = data.desc;
        document.getElementById('disp-status').innerText = data.status;

        const bar = document.getElementById('disp-bar');
        let width = (val / 40) * 100;
        if(width > 100) width = 100;
        bar.style.width = width + "%";

        if(val > 20) bar.style.backgroundColor = "#ff2a00";
        else if (val > 10) bar.style.backgroundColor = "#ffff00";
        else bar.style.backgroundColor = "#ccff00";
    }
}

// Init Peta saat load (hanya jika elemen map ada)
if(document.querySelector('.map-wrapper')) {
    updateMapColors();
}
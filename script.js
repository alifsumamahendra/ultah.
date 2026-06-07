const unlockBtn = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error");
const bgAudio = document.getElementById("bgAudio");

function bindEvents() {
    if (!unlockBtn || !passwordInput) return;

    unlockBtn.addEventListener("click", checkPassword);
    passwordInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            checkPassword();
        }
    });
}

bindEvents();

// Debug: log element availability
console.log('unlockBtn', !!unlockBtn, 'passwordInput', !!passwordInput, 'bgAudio', !!bgAudio);

if (bgAudio) {
    bgAudio.addEventListener('error', (e) => {
        console.error('Audio failed to load', e);
        const manualPlay = document.getElementById('manualPlay');
        if (manualPlay) {
            manualPlay.classList.remove('hidden');
            manualPlay.innerText = 'Putar Musik (gagal muat otomatis)';
        }
        if (errorMessage) errorMessage.innerText = 'Audio gagal dimuat. Cek nama file.';
    });

    bgAudio.addEventListener('canplay', () => {
        console.log('Audio canplay event fired');
    });
}

// Try to autoplay muted on load; if blocked, show manual play button
document.addEventListener('DOMContentLoaded', () => {
    if (!bgAudio) return;

    bgAudio.muted = true;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // autoplay started (muted)
        }).catch(() => {
            const manualPlay = document.getElementById('manualPlay');
            if (manualPlay) {
                manualPlay.classList.remove('hidden');
                manualPlay.addEventListener('click', () => {
                    bgAudio.muted = false;
                    bgAudio.play().catch(() => {});
                    manualPlay.classList.add('hidden');
                });
            }
        });
    }
});

function checkPassword() {
    if (!passwordInput || !errorMessage) return;

    const password = passwordInput.value.trim();

    if (password === "5555") {
        errorMessage.innerText = "";
        document.getElementById("page1").classList.add("hidden");
        document.getElementById("page2").classList.remove("hidden");
        if (bgAudio && typeof bgAudio.play === 'function') {
            // Unmute and play audibly on unlock
            bgAudio.muted = false;
            bgAudio.currentTime = 0;
            bgAudio.volume = 0.6;
            bgAudio.play().catch(() => {
                /* If still blocked, user can press manual play button */
            });
        }
    } else {
        errorMessage.innerText = "Password salah!";
    }
}
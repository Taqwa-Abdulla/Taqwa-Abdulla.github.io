 document.getElementById("year").textContent = new Date().getFullYear();

        const gifs = [
            "media/swing-cute.gif",
            "media/sonic-advance-sonic.gif"
        ];

        const intervalMs = 4000; // Switch every 4 seconds
        const gifEl = document.getElementById("statusGif");
        let currentIndex = 0;

        // Preload GIFs so switching feels instant
        gifs.forEach((src) => {
            const img = new Image();
            img.src = src;
        });

        function showNextGif() {
            currentIndex = (currentIndex + 1) % gifs.length;
            gifEl.src = gifs[currentIndex];
        }

        // Auto-rotate
        let timer = setInterval(showNextGif, intervalMs);

        // Click the GIF to cycle to the next one immediately
        gifEl.addEventListener("click", () => {
            clearInterval(timer);
            showNextGif();
            timer = setInterval(showNextGif, intervalMs);
        });
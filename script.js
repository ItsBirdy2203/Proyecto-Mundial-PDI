document.addEventListener('DOMContentLoaded', function() {
    console.log("🟢 El código JS ha cargado y el HTML está listo.");

    // --- 1. REFERENCIAS AL HTML ---
    const startBtn = document.getElementById("startBtn");
    const backBtn = document.getElementById("backBtn");
    const introScreen = document.getElementById("intro");
    const arUILayer = document.getElementById("ar-ui-layer");
    const arContainer = document.getElementById("ar-container");
    const sceneEl = document.querySelector('a-scene');

    // VERIFICACIÓN DE SEGURIDAD
    if (!startBtn) {
        console.error("🔴 ERROR CRÍTICO: No encuentro el botón 'startBtn'. Revisa tu HTML.");
        return; // Detener ejecución si no hay botón
    } else {
        console.log("✅ Botón de inicio detectado correctamente.");
    }

    // --- 2. CONTROL DEL BOTÓN "ESCANEAR" ---
    startBtn.addEventListener("click", () => {
        console.log("🚀 CLIC DETECTADO EN INICIAR");

        // Ocultar inicio / Mostrar AR
        if(introScreen) introScreen.style.display = "none";
        if(arUILayer) arUILayer.style.display = "flex";
        if(arContainer) arContainer.style.display = "block";

        // Iniciar MindAR
        if (sceneEl && sceneEl.systems["mindar-image-system"]) {
            sceneEl.systems["mindar-image-system"].start();
            console.log("📷 Cámara iniciada");
        } else if (sceneEl) {
            sceneEl.addEventListener('loaded', () => {
                sceneEl.systems["mindar-image-system"].start();
                console.log("📷 Cámara iniciada (Carga diferida)");
            });
        }
    });

    // --- 3. CONTROL DEL BOTÓN "SALIR" ---
    if(backBtn) {
        backBtn.addEventListener("click", () => {
            console.log("🛑 Volviendo al inicio...");
            if(sceneEl && sceneEl.systems["mindar-image-system"]) {
                sceneEl.systems["mindar-image-system"].stop();
            }
            window.location.reload();
        });
    }

    // --- 4. CONFIGURAR FUNCIONES GLOBALES (Stats, Trivia, Video) ---
    // Estas funciones deben ser accesibles desde el HTML (onclick="...")
    
    window.showStats = function() {
        console.log("📊 Click en Stats");
        hideAllPopups();
        const box = document.getElementById("statsBox");
        if(box) {
            box.style.display = "block";
            box.innerHTML = `
                <h3>Estadísticas Rápidas</h3>
                <p>Sedes: México, USA, Canadá</p>
                <p>Equipos: 48</p>
                <button onclick="document.getElementById('statsBox').style.display='none'" style="margin-top:15px; padding:8px 15px; background:red; color:white; border:none; border-radius:5px; cursor:pointer;">Cerrar</button>
            `;
        }
    };

    window.showTrivia = function() {
        console.log("❓ Click en Trivia");
        hideAllPopups();
        const box = document.getElementById("triviaBox");
        if(box) {
            box.style.display = "block";
            // Lógica simple de trivia
            document.getElementById("triviaQuestion").innerText = "¿Sede de la final 2026?";
            const opts = document.getElementById("triviaOptions");
            opts.innerHTML = `<button onclick="alert('¡Correcto!')" style="padding:10px; margin:5px;">USA</button>
                              <button onclick="alert('Incorrecto')" style="padding:10px; margin:5px;">México</button>`;
        }
    };

    window.showVideo = function() {
        console.log("🎥 Click en Video");
        hideAllPopups();
        const box = document.getElementById("videoBox");
        if(box) box.style.display = "block";
    };

    window.togglePlayPause = function() {
        const v = document.getElementById("videoPlayer");
        if(v) v.paused ? v.play() : v.pause();
    };

    window.closeVideo = function() {
        const box = document.getElementById("videoBox");
        const v = document.getElementById("videoPlayer");
        if(box) box.style.display = "none";
        if(v) v.pause();
    };

    function hideAllPopups() {
        const ids = ["statsBox", "triviaBox", "videoBox"];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if(el) el.style.display = "none";
        });
    }

    // --- 5. DETECCIÓN DE TARGETS (LOG) ---
    if(sceneEl) {
        sceneEl.addEventListener("renderstart", () => {
            console.log("👁️ Sistema de renderizado listo.");
            const targets = document.querySelectorAll("[mindar-image-target]");
            targets.forEach(target => {
                target.addEventListener("targetFound", () => {
                    console.log("🎯 OBJETIVO ENCONTRADO");
                    const p = document.getElementById("buttons-panel");
                    if(p) p.style.display = "flex";
                    const g = document.querySelector(".scan-guide");
                    if(g) g.style.display = "none";
                });
                target.addEventListener("targetLost", () => {
                    console.log("❌ Objetivo perdido");
                    const p = document.getElementById("buttons-panel");
                    if(p) p.style.display = "none";
                    const g = document.querySelector(".scan-guide");
                    if(g) g.style.display = "block";
                });
            });
        });
    }
});
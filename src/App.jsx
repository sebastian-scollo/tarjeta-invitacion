import { useState, useEffect, useRef } from 'react';
import './App.css';
import Confetti from "react-confetti";

export default function App() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // 🔥 NUEVO: estado para controlar la intro
  const [showIntro, setShowIntro] = useState(true);
  const videoRef = useRef(null);

  const fechaEvento = new Date("2026-01-02T19:00:00");
  const hoy = new Date();
  const diferenciaDias = Math.ceil((fechaEvento - hoy) / (1000 * 60 * 60 * 24));

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const SHEET_ENDPOINT = "https://script.google.com/macros/s/AKfycbx3P5eG6AxZCQZD-9V2Mj59hb2avt4ccHBCuklPNP_p3DD3x4RQK27yi_h-lmZEQ4BW/exec";
  const SECRET_TOKEN = "Giovanna2412";

  const handleSubmit = async (e) => {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector('input[type="text"]').value.trim();
  const adultsCount = form.querySelector('input[name="adultsCount"]').value;
  const kidsCount = form.querySelector('input[name="kidsCount"]').value;

  setShowModal(true);
  setShowConfetti(true);
  setTimeout(() => setShowConfetti(false), 5000);

 // form-urlencoded
const formData = new URLSearchParams();
formData.append("name", name);
formData.append("adultsCount", adultsCount); // <- NUEVO
formData.append("kidsCount", kidsCount);
formData.append("secret", SECRET_TOKEN);

try {
  await fetch(SHEET_ENDPOINT, {
    method: "POST",
    body: formData,
    mode: "no-cors"  // necesario para evitar errores de CORS
    // No pongas headers tipo Content-Type ni X-Secret, 
    // con no-cors no los puedes leer en la respuesta
  });
} catch (err) {
  console.error("Error al enviar:", err);
}


  form.reset();
};



  const startIntro = async () => {
  setShowIntro(false);

  try {
    const video = videoRef.current;

    if (video) {
      video.muted = false;      
      video.currentTime = 0;    
      await video.play();       

      // Activar fullscreen
      if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        await video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        await video.msRequestFullscreen();
      }

      // Cuando termina el video, salir de fullscreen
      video.onended = () => {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
      };

      // 🔥 Si el usuario SALE del fullscreen por su cuenta
      document.addEventListener("fullscreenchange", () => {
        const video = videoRef.current;

        if (!document.fullscreenElement && video) {
          video.muted = true;    // Apagar sonido
          video.pause();         // (Opcional) detener video
          video.currentTime = 0; // (Opcional) volver al inicio
        }
      });
    }
  } catch (error) {
    console.log("Error al iniciar la intro:", error);
  }
};



  return (
    
    <><video
      ref={videoRef}
      src="/videos/intro.mp4"
      className="hidden"
    ></video>
    <div className="min-h-screen flex flex-col items-center text-center p-6 relative">

        {/* Confeti */}
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={200} />
        )}

        {/* 🔥 OVERLAY INICIAL (INTRO) */}
        {showIntro && (
          <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 text-white">
            <h1 className="text-3xl mb-6">🎉 Estás listo? 🎉</h1>

            <button
              onClick={startIntro}
              className="bg-pink-500 hover:bg-pink-600 text-white text-xl font-semibold py-3 px-6 rounded-2xl shadow-lg transition"
            >
              Abrir invitación
            </button>
          </div>
        )}


        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 max-w-sm mx-auto shadow-lg text-center">
              <h2 className="text-xl font-semibold mb-4 text-pink-700">¡Gracias!</h2>
              <p className="mb-4">¡Gracias por confirmar tu asistencia!</p>
              <button
                onClick={() => setShowModal(false)}
                className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}

        {/* ENCABEZADO */}
        <header className="mt-0 z-10">
          <h1 className="titulo-invitacion text-pink-700 text-6xl mt-0">
            Te invito a mi cumple 4
          </h1>
          <p className="text-md text-gray-700 mt-1">
            El día <span className="font-semibold">Viernes 2 de Enero de 2026</span><br />
            de 20:00 a 00:00
          </p>
          <p className="mt-3 text-pink-600 font-medium">
            🎉 ¡Faltan {diferenciaDias} días! 🎉
          </p>
        </header>

        {/* VIDEO animado (el de la página, SE MANTIENE mute) */}
        <div className="mt-6 w-full max-w-md z-10">
          <video
            src="/videos/intro_loop.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="rounded-2xl shadow-lg w-full" />
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-2xl mt-10 p-6 w-full max-w-md z-10"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Confirmar asistencia</h2>

          <div className="mb-4 text-left">
            <label className="block text-gray-700 mb-1">Tu nombre</label>
            <input
              type="text"
              name="name"  // <- importante
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>
          {/* NUEVO CAMPO: Cantidad de adultos */}
          <div className="mb-4 text-left">
            <label className="block text-gray-700 mb-1">Cantidad de adultos que vienen</label>
            <input
              type="number"
              name="adultsCount"
              min="0"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>
          {/* NUEVO CAMPO: Cantidad de niños */}
          <div className="mb-4 text-left">
            <label className="block text-gray-700 mb-1">Cantidad de niños que vienen</label>
            <input
              type="number"
              name="kidsCount"  // <- importante
              min="0"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Confirmar asistencia
          </button>
        </form>


        {/* MAPA */}
        <section className="mt-10 w-full max-w-md z-10">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">📍 Estamos ubicados acá</h2>
          <iframe
            title="Ubicación del evento"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3277.91878656163!2d-58.29802542523453!3d-34.75763857289956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a32c3174869027%3A0xd7de2dabab0952a6!2sFornabaio%204163%2C%20B1879%20Quilmes%20Oeste%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1763689303531!5m2!1ses-419!2sar"
            width="100%"
            height="250"
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl shadow-md border-0"
          ></iframe>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 text-gray-600 text-sm z-10">
          Gio Enterprise © 2026 Todos los derechos reservados.
        </footer>
      </div></>
  );
}

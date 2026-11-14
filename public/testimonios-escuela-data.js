/**
 * testimonios-escuela-data.js — Testimonios reales de estudiantes y egresados de la Escuela Flor de Chañar
 * Incluye videos de YouTube, videos de archivo institucional (MP4) y reseñas verificadas por programa.
 */

const TESTIMONIOS_ESTUDIANTES = [
    // ── Reseñas Escritas de Egresadas ──
    {
        id: "texto-1",
        tipo: "texto",
        autor: "Feña Loica",
        avatar: "F",
        calificacion: 5,
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede San Pedro de Atacama",
        ano: "2018",
        comentario: "Feliz de haber podido ser parte de este maravilloso curso, junto a la mejor profesora y profesional Carolina Castillo. Logré aprender en su totalidad todas las variantes de la masoterapia holística... que además de ser una tremenda herramienta para la vida en general, es también una forma de medicina ancestral. Así que me voy más que contenta y cargada de energía positiva... agradezco también al bello grupo que formamos con todas mis compañeras. Lo repetiría mil veces... ¡gracias totales!",
        destacado: true
    },
    {
        id: "texto-2",
        tipo: "texto",
        autor: "Leticia",
        avatar: "L",
        calificacion: 5,
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede San Pedro de Atacama",
        ano: "2016",
        comentario: "¡Hola! No quiero dejar de agradecer todo lo que aprendí en el Curso de Masoterapia. La claridad de las clases, el conocimiento profundo y todo lo que aporta la docente sobre cada uno de los tratamientos y el cuidado del paciente. ¡Muchas Gracias!",
        destacado: true
    },
    {
        id: "texto-3",
        tipo: "texto",
        autor: "Paola Miranda",
        avatar: "P",
        calificacion: 5,
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede Calama",
        ano: "2017",
        comentario: "Excelente calidad docente, profesionalismo y metodología práctica en los cursos. La mejor experiencia formativa para emprender en terapias naturales. ¡Muchas gracias!",
        destacado: true
    },

    // ── Videos de YouTube de Estudiantes ──
    {
        id: "yt-DH9OnZA4GRQ",
        tipo: "video_yt",
        youtubeId: "DH9OnZA4GRQ",
        videoUrl: "https://www.youtube.com/watch?v=DH9OnZA4GRQ",
        autor: "Fany Cruz",
        titulo: "Testimonio Fany Cruz — Estudiante de Terapeuta Integral",
        programa: "Terapeuta Integral",
        categoria: "terapeuta_integral",
        sede: "Escuela Flor de Chañar",
        duracion: "Video",
        descripcion: "Fany comparte su experiencia y cómo la formación integral le entregó herramientas profesionales de sanación y crecimiento personal.",
        thumbnail: "https://i.ytimg.com/vi/DH9OnZA4GRQ/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-wYtpuMmYgaA",
        tipo: "video_yt",
        youtubeId: "wYtpuMmYgaA",
        videoUrl: "https://www.youtube.com/watch?v=wYtpuMmYgaA",
        autor: "Estudiante de Masoterapia",
        titulo: "Entrevista a Estudiante de Masoterapia Profesional — Calama",
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede Calama",
        duracion: "Video",
        descripcion: "Vivencia real de una estudiante durante la práctica presencial intensiva del curso de Masoterapia en Calama.",
        thumbnail: "https://i.ytimg.com/vi/wYtpuMmYgaA/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-xu38v2T6-HE",
        tipo: "video_yt",
        youtubeId: "xu38v2T6-HE",
        videoUrl: "https://www.youtube.com/watch?v=xu38v2T6-HE",
        autor: "Estudiante de Masoterapia",
        titulo: "Aprendizaje y Práctica en Masoterapia Profesional — Calama",
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede Calama",
        duracion: "Video",
        descripcion: "Demostración y testimonio sobre las técnicas manuales, anatomía y acompañamiento docente en el programa de Masoterapia.",
        thumbnail: "https://i.ytimg.com/vi/xu38v2T6-HE/hqdefault.jpg",
        destacado: false
    },
    {
        id: "yt-jjpQBHEUoPo",
        tipo: "video_yt",
        youtubeId: "jjpQBHEUoPo",
        videoUrl: "https://www.youtube.com/watch?v=jjpQBHEUoPo",
        autor: "Estudiante de Terapeuta Integral",
        titulo: "Experiencia en el Curso de Terapeuta Integral",
        programa: "Terapeuta Integral",
        categoria: "terapeuta_integral",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Relato de una estudiante sobre la formación holística, la ética terapéutica y la aplicación práctica de las técnicas aprendidas.",
        thumbnail: "https://i.ytimg.com/vi/jjpQBHEUoPo/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-GORmtCYjwdw",
        tipo: "video_yt",
        youtubeId: "GORmtCYjwdw",
        videoUrl: "https://www.youtube.com/watch?v=GORmtCYjwdw",
        autor: "María Ester",
        titulo: "Testimonio María Ester — Estudiante de Formación Holística",
        programa: "Terapeuta Integral",
        categoria: "terapeuta_integral",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "María Ester comparte la calidez del equipo y la profunda transformación personal y vocacional que vivió durante su diplomado.",
        thumbnail: "https://i.ytimg.com/vi/GORmtCYjwdw/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-g4L5dEejuRA",
        tipo: "video_yt",
        youtubeId: "g4L5dEejuRA",
        videoUrl: "https://www.youtube.com/watch?v=g4L5dEejuRA",
        autor: "Estudiante Terapeuta",
        titulo: "Terapeuta Integral: Masoterapia y Reflexología",
        programa: "Masoterapia y Reflexología",
        categoria: "masoterapia",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Opinión sobre la integración de técnicas corporales de masoterapia junto a la reflexología podal y el enfoque holístico.",
        thumbnail: "https://i.ytimg.com/vi/g4L5dEejuRA/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-EiwrBVyRl2k",
        tipo: "video_yt",
        youtubeId: "EiwrBVyRl2k",
        videoUrl: "https://www.youtube.com/watch?v=EiwrBVyRl2k",
        autor: "Egresada Diplomado",
        titulo: "Diplomado en Reflexología Holística, Biomagnetismo y Flores de Bach",
        programa: "Reflexología & Flores de Bach",
        categoria: "reflexologia_flores",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Testimonio detallado sobre el aprendizaje en terapias vibracionales, flores de Bach y biomagnetismo médico complementario.",
        thumbnail: "https://i.ytimg.com/vi/EiwrBVyRl2k/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-42FmXf5EwJo",
        tipo: "video_yt",
        youtubeId: "42FmXf5EwJo",
        videoUrl: "https://www.youtube.com/watch?v=42FmXf5EwJo",
        autor: "Carlos",
        titulo: "Carlos — Testimonio Formación en Terapia Emocional",
        programa: "Terapia Emocional (T.E.E.)",
        categoria: "terapia_emocional",
        sede: "Escuela Internacional",
        duracion: "Video",
        descripcion: "Carlos explica el impacto del acompañamiento emocional, el trabajo transgeneracional y la metodología de la escuela.",
        thumbnail: "https://i.ytimg.com/vi/42FmXf5EwJo/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-Im3hVZyVBVo",
        tipo: "video_yt",
        youtubeId: "Im3hVZyVBVo",
        videoUrl: "https://www.youtube.com/watch?v=Im3hVZyVBVo",
        autor: "Lorena",
        titulo: "Lorena — Agradecimientos y Testimonio Estudiante",
        programa: "Terapeuta Integral",
        categoria: "terapeuta_integral",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Palabras de gratitud y valoración por la cercanía docente, el material pedagógico y el ambiente de aprendizaje.",
        thumbnail: "https://i.ytimg.com/vi/Im3hVZyVBVo/hqdefault.jpg",
        destacado: false
    },
    {
        id: "yt-G6qvfdwDm1A",
        tipo: "video_yt",
        youtubeId: "G6qvfdwDm1A",
        videoUrl: "https://www.youtube.com/watch?v=G6qvfdwDm1A",
        autor: "Belén",
        titulo: "Belén — Testimonio de Estudiante y Terapeuta",
        programa: "Masoterapia y Terapias",
        categoria: "masoterapia",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Relato sobre cómo pudo iniciar su propia consulta terapéutica gracias a la práctica y respaldo de la escuela.",
        thumbnail: "https://i.ytimg.com/vi/G6qvfdwDm1A/hqdefault.jpg",
        destacado: false
    },
    {
        id: "yt-zQvbybxWUwg",
        tipo: "video_yt",
        youtubeId: "zQvbybxWUwg",
        videoUrl: "https://www.youtube.com/watch?v=zQvbybxWUwg",
        autor: "Silvana",
        titulo: "Silvana — Testimonio de Formación Terapéutica",
        programa: "Terapeuta Integral",
        categoria: "terapeuta_integral",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Silvana detalla la confianza y seguridad que adquirió para atender pacientes desde el primer día.",
        thumbnail: "https://i.ytimg.com/vi/zQvbybxWUwg/hqdefault.jpg",
        destacado: false
    },
    {
        id: "yt-cSZPx9K48yw",
        tipo: "video_yt",
        youtubeId: "cSZPx9K48yw",
        videoUrl: "https://www.youtube.com/watch?v=cSZPx9K48yw",
        autor: "Sandra",
        titulo: "Sandra — Experiencia en la Escuela Flor de Chañar",
        programa: "Formación Holística",
        categoria: "institucional",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Sandra destaca el profesionalismo, la entrega humana del equipo docente y el rigor en cada módulo de estudio.",
        thumbnail: "https://i.ytimg.com/vi/cSZPx9K48yw/hqdefault.jpg",
        destacado: false
    },
    {
        id: "yt-5G0mbXoUB_Y",
        tipo: "video_yt",
        youtubeId: "5G0mbXoUB_Y",
        videoUrl: "https://www.youtube.com/watch?v=5G0mbXoUB_Y",
        autor: "Equipo Docente & Egresados",
        titulo: "Sobre la Escuela de Terapias Flor de Chañar — Filosofía y Trayectoria",
        programa: "Escuela Flor de Chañar",
        categoria: "institucional",
        sede: "La Serena & Calama",
        duracion: "Video Institucional",
        descripcion: "Conoce las instalaciones, el enfoque pedagógico y la comunidad terapéutica que respalda a todos nuestros estudiantes.",
        thumbnail: "https://i.ytimg.com/vi/5G0mbXoUB_Y/hqdefault.jpg",
        destacado: true
    },
    {
        id: "yt-h6DRq72cXIc",
        tipo: "video_yt",
        youtubeId: "h6DRq72cXIc",
        videoUrl: "https://www.youtube.com/watch?v=h6DRq72cXIc",
        autor: "Sheila",
        titulo: "Sheila — Testimonio Terapia BGV e Hipnosis",
        programa: "Hipnosis & Banda Gástrica Virtual",
        categoria: "hipnosis_bgv",
        sede: "EyCT Flor de Chañar",
        duracion: "Video",
        descripcion: "Experiencia en hipnosis clínica y reprocesamiento subconsciente aplicada al bienestar integral.",
        thumbnail: "https://i.ytimg.com/vi/h6DRq72cXIc/hqdefault.jpg",
        destacado: false
    },

    // ── Videos MP4 Directos de Estudiantes ──
    {
        id: "mp4-katherine",
        tipo: "video_mp4",
        videoUrl: "https://web1.flordechanar.cl/wp-content/uploads/2024/01/TESTIMONIO-KATHERINE-M.mp4",
        autor: "Katherine M.",
        titulo: "Katherine M. — Testimonio Estudiante de Masoterapia Profesional",
        programa: "Masoterapia Profesional",
        categoria: "masoterapia",
        sede: "Sede Presencial",
        duracion: "Video",
        descripcion: "Katherine relata cómo las técnicas de masoterapia aprendidas le permitieron abrir su propio emprendimiento terapéutico con éxito.",
        destacado: true
    },
    {
        id: "mp4-nidia",
        tipo: "video_mp4",
        videoUrl: "https://web1.flordechanar.cl/wp-content/uploads/2024/01/Testimonio-Senora-Nidia.mp4",
        autor: "Sra. Nidia",
        titulo: "Sra. Nidia — Testimonio y Vocación en Terapias Naturales",
        programa: "Formación Holística",
        categoria: "terapeuta_integral",
        sede: "Escuela Flor de Chañar",
        duracion: "Video",
        descripcion: "Emotivo testimonio de superación, aprendizaje constante y amor por el servicio a través de las terapias complementarias.",
        destacado: true
    },
    {
        id: "mp4-opinion-estudiante",
        tipo: "video_mp4",
        videoUrl: "https://web1.flordechanar.cl/wp-content/uploads/2023/01/Opinion_estudiante_EyCT_Chile.mp4",
        autor: "Estudiante EyCT Chile",
        titulo: "Opinión y Experiencia Estudiantil en Flor de Chañar",
        programa: "Formación de Terapeutas",
        categoria: "institucional",
        sede: "Chile",
        duracion: "Video",
        descripcion: "Reseña de una alumna sobre el ambiente de estudio, el apoyo en tutorías y la práctica con casos reales.",
        destacado: false
    },
    {
        id: "mp4-original",
        tipo: "video_mp4",
        videoUrl: "https://web1.flordechanar.cl/wp-content/uploads/2021/10/testimonio-Original.mp4",
        autor: "Egresada Certificada",
        titulo: "Testimonio de Egresada — Certificación y Empleabilidad",
        programa: "Masoterapia & Bienestar",
        categoria: "masoterapia",
        sede: "Chile",
        duracion: "Video",
        descripcion: "La importancia de contar con un diploma reconocido y la satisfacción de transformar la salud y vida de los pacientes.",
        destacado: false
    }
];

function ensureTewDom() {
    // Inyectar CSS local si no está definido
    if (!document.getElementById("testimonio-escuela-styles")) {
        const style = document.createElement("style");
        style.id = "testimonio-escuela-styles";
        style.innerHTML = `
            .tew-wrapper { width: 100%; margin: 2rem 0; font-family: 'Inter', sans-serif; }
            .tew-trust-badge {
                background: linear-gradient(135deg, #1e2922 0%, #2D3A2C 100%);
                color: #fff; padding: 1.75rem 2rem; border-radius: 20px;
                display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
                gap: 1.5rem; box-shadow: 0 12px 30px rgba(45, 58, 44, 0.15);
                margin-bottom: 2rem; border: 1px solid rgba(212, 163, 115, 0.35);
            }
            .tew-badge-stats { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
            .tew-stat-item { display: flex; flex-direction: column; }
            .tew-stat-num {
                font-family: 'Playfair Display', serif; font-size: 2.2rem; font-weight: 700;
                color: #D4A373; line-height: 1;
            }
            .tew-stat-label { font-size: 0.78rem; text-transform: uppercase; color: rgba(255,255,255,0.75); letter-spacing: 0.5px; margin-top: 0.25rem; font-weight: 600; }
            .tew-badge-text h3 {
                font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #fff; margin-bottom: 0.3rem;
            }
            .tew-badge-text p {
                font-size: 0.92rem; color: rgba(255,255,255,0.85); margin: 0; max-width: 620px; line-height: 1.5;
            }
            .tew-badge-pill {
                background: rgba(212, 163, 115, 0.15); border: 1px solid rgba(212, 163, 115, 0.5);
                color: #D4A373; padding: 0.6rem 1.2rem; border-radius: 9999px;
                font-size: 0.85rem; font-weight: 700; display: inline-flex; align-items: center; gap: 0.5rem;
            }
            .tew-header { text-align: center; margin-bottom: 1.75rem; }
            .tew-header h2 { font-size: 2.2rem; color: #2C3531; font-family: 'Playfair Display', serif; margin-bottom: 0.5rem; }
            .tew-header p { color: #64748B; font-size: 1.05rem; max-width: 680px; margin: 0 auto; line-height: 1.6; }
            
            .tew-filters {
                display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin-bottom: 2rem;
            }
            .tew-filter-btn {
                background: #fff; border: 1.5px solid #E2E8F0; color: #475569; padding: 0.55rem 1.15rem;
                border-radius: 9999px; font-size: 0.86rem; font-weight: 600; cursor: pointer;
                transition: all 0.25s ease; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: inline-flex; align-items: center; gap: 0.4rem;
            }
            .tew-filter-btn:hover { border-color: #687A61; color: #687A61; transform: translateY(-1px); }
            .tew-filter-btn.active {
                background: #687A61; color: #fff; border-color: #687A61;
                box-shadow: 0 4px 14px rgba(104, 122, 97, 0.28);
            }
            
            .tew-grid {
                display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.6rem;
            }
            
            /* Tarjeta Base */
            .tew-card {
                background: #fff; border-radius: 18px; border: 1.5px solid #E2E8F0;
                box-shadow: 0 4px 18px rgba(0,0,0,0.04); overflow: hidden;
                display: flex; flex-direction: column; transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
            }
            .tew-card:hover {
                transform: translateY(-4px); box-shadow: 0 14px 30px rgba(0,0,0,0.08);
                border-color: rgba(104, 122, 97, 0.35);
            }

            /* Tarjeta de Video */
            .tew-video-box {
                position: relative; width: 100%; aspect-ratio: 16/9; background: #0f172a; overflow: hidden;
            }
            .tew-video-thumb {
                width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease;
            }
            .tew-card:hover .tew-video-thumb { transform: scale(1.04); }
            .tew-play-overlay {
                position: absolute; inset: 0; background: rgba(0,0,0,0.35);
                display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.3s ease;
            }
            .tew-play-overlay:hover { background: rgba(0,0,0,0.18); }
            .tew-play-circle {
                width: 58px; height: 58px; border-radius: 50%; background: #687A61;
                color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.6rem;
                box-shadow: 0 8px 24px rgba(0,0,0,0.4); transition: transform 0.2s ease, background 0.2s ease;
                padding-left: 3px;
            }
            .tew-play-overlay:hover .tew-play-circle {
                transform: scale(1.12); background: #52634C;
            }
            .tew-video-tag {
                position: absolute; top: 12px; left: 12px;
                background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(6px); color: #fff;
                padding: 0.28rem 0.7rem; border-radius: 6px; font-size: 0.72rem; font-weight: 700;
                display: inline-flex; align-items: center; gap: 0.35rem; letter-spacing: 0.5px;
            }
            
            .tew-card-body { padding: 1.4rem; flex-grow: 1; display: flex; flex-direction: column; }
            .tew-card-meta {
                display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;
            }
            .tew-prog-badge {
                background: #F1F5F9; color: #687A61; font-size: 0.75rem; font-weight: 700;
                padding: 0.25rem 0.65rem; border-radius: 6px; border: 1px solid #E2E8F0;
            }
            .tew-sede-text { font-size: 0.76rem; color: #94A3B8; font-weight: 500; display: inline-flex; align-items: center; gap: 0.25rem; }
            .tew-card-title {
                font-size: 1.05rem; font-weight: 700; color: #1E293B; margin-bottom: 0.5rem; line-height: 1.4;
                font-family: 'Playfair Display', serif;
            }
            .tew-card-desc {
                font-size: 0.88rem; color: #64748B; line-height: 1.55; margin-bottom: 1rem; flex-grow: 1;
            }
            .tew-card-footer {
                display: flex; align-items: center; justify-content: space-between; padding-top: 0.85rem;
                border-top: 1px solid #F1F5F9; font-size: 0.82rem;
            }
            .tew-author-info { display: flex; align-items: center; gap: 0.55rem; }
            .tew-avatar-circle {
                width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #687A61 0%, #52634C 100%);
                color: #fff; font-weight: 700; font-size: 0.88rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
            }
            .tew-author-name { font-weight: 700; color: #2C3531; font-size: 0.88rem; }
            .tew-stars-gold { color: #F59E0B; font-size: 0.92rem; letter-spacing: 1px; }

            /* Modal de Video */
            .tew-modal {
                position: fixed; inset: 0; background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(6px);
                z-index: 99999; display: none; align-items: center; justify-content: center; padding: 1.5rem;
            }
            .tew-modal-content {
                background: #000; border-radius: 16px; width: 100%; max-width: 820px; overflow: hidden;
                box-shadow: 0 25px 60px rgba(0,0,0,0.5); position: relative;
            }
            .tew-modal-close {
                position: absolute; top: -45px; right: 0; background: none; border: none;
                color: #fff; font-size: 2rem; cursor: pointer; display: flex; align-items: center; gap: 0.3rem;
            }
            .tew-modal-video-wrap { position: relative; width: 100%; aspect-ratio: 16/9; }
            .tew-modal-video-wrap iframe, .tew-modal-video-wrap video {
                width: 100%; height: 100%; border: none; display: block;
            }

            @media (max-width: 768px) {
                .tew-header h2 { font-size: 1.8rem; }
                .tew-trust-badge { flex-direction: column; text-align: center; }
                .tew-badge-stats { justify-content: center; }
                .tew-badge-pill { align-self: center; }
                .tew-grid { grid-template-columns: 1fr; }
            }
        `;
        document.head.appendChild(style);
    }

    // Modal global de video (insertado una sola vez en el body)
    if (!document.getElementById("tew-global-modal")) {
        const modalDiv = document.createElement("div");
        modalDiv.id = "tew-global-modal";
        modalDiv.className = "tew-modal";
        modalDiv.innerHTML = `
            <div class="tew-modal-content">
                <button type="button" class="tew-modal-close" onclick="closeTewModal()">✕</button>
                <div class="tew-modal-video-wrap" id="tew-modal-player-box"></div>
            </div>
        `;
        modalDiv.addEventListener("click", (e) => {
            if (e.target === modalDiv) closeTewModal();
        });
        document.body.appendChild(modalDiv);
    }
}

/**
 * Renderiza el Widget Multimedia de Testimonios de Estudiantes.
 * @param {string} containerId - ID del contenedor donde se insertará el widget.
 * @param {Object} options - Opciones de configuración (categoria, maxItems, showFilters, showTrustBadge, layout).
 */
function renderTestimoniosEscuelaWidget(containerId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    ensureTewDom();

    const {
        categoria = "todos",
        maxItems = 30,
        showFilters = true,
        showTrustBadge = true,
        title = "Historias Reales de Nuestros Estudiantes y Egresados",
        subtitle = "Conoce las vivencias, aprendizajes y logros de quienes se han formado con nosotros en La Serena, Calama y Online."
    } = options;

    // Estructura HTML base
    let html = `<div class="tew-wrapper">`;

    // 1. Trust Badge
    if (showTrustBadge) {
        html += `
            <div class="tew-trust-badge">
                <div class="tew-badge-stats">
                    <div class="tew-stat-item">
                        <span class="tew-stat-num">15+</span>
                        <span class="tew-stat-label">Años de Trayectoria</span>
                    </div>
                    <div style="width: 1px; height: 38px; background: rgba(255,255,255,0.2);"></div>
                    <div class="tew-stat-item">
                        <span class="tew-stat-num">1.200+</span>
                        <span class="tew-stat-label">Terapeutas Formados</span>
                    </div>
                    <div style="width: 1px; height: 38px; background: rgba(255,255,255,0.2);"></div>
                    <div class="tew-stat-item">
                        <span class="tew-stat-num">100%</span>
                        <span class="tew-stat-label">Práctica Clínica Real</span>
                    </div>
                </div>
                <div class="tew-badge-text">
                    <h3>Experiencias que Inspiran y Transforman</h3>
                    <p>La mayor satisfacción de nuestra escuela es ver a nuestros egresados ejercer con vocación, abrir sus consultas y transformar la salud de sus comunidades en todo Chile.</p>
                </div>
                <div class="tew-badge-pill">
                    <i class="ph ph-seal-check" style="font-size: 1.25rem;"></i>
                    <span>Testimonios Auténticos</span>
                </div>
            </div>
        `;
    }

    // 2. Encabezado
    html += `
        <div class="tew-header">
            <h2>${title}</h2>
            <p>${subtitle}</p>
        </div>
    `;

    // 3. Pestañas de Filtro
    if (showFilters) {
        const filterTabs = [
            { id: "todos", label: "🌟 Todos los Testimonios" },
            { id: "masoterapia", label: "💆 Masoterapia Profesional" },
            { id: "terapeuta_integral", label: "🌿 Terapeuta Integral" },
            { id: "terapia_emocional", label: "🌳 Terapia Emocional (T.E.E.)" },
            { id: "reflexologia_flores", label: "🌸 Reflexología & Flores de Bach" },
            { id: "solo_videos", label: "🎥 Solo Videos" },
            { id: "solo_resenas", label: "✍️ Reseñas Escritas" }
        ];

        html += `<div class="tew-filters">`;
        filterTabs.forEach((tab, i) => {
            const active = (tab.id === categoria) ? "active" : (categoria === "todos" && i === 0 ? "active" : "");
            html += `<button type="button" class="tew-filter-btn ${active}" data-cat="${tab.id}">${tab.label}</button>`;
        });
        html += `</div>`;
    }

    // 4. Grilla de Tarjetas
    html += `<div class="tew-grid" id="${containerId}-grid"></div>`;
    html += `</div>`;

    container.innerHTML = html;

    const grid = document.getElementById(`${containerId}-grid`);

    // Función interna para renderizar tarjetas según filtro
    function renderCards(filtro = "todos") {
        let items = TESTIMONIOS_ESTUDIANTES;

        if (filtro === "solo_videos") {
            items = items.filter(t => t.tipo === "video_yt" || t.tipo === "video_mp4");
        } else if (filtro === "solo_resenas") {
            items = items.filter(t => t.tipo === "texto");
        } else if (filtro !== "todos") {
            items = items.filter(t => t.categoria === filtro || t.categoria === "institucional");
        }

        items = items.slice(0, maxItems);

        if (items.length === 0) {
            grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748B; padding: 2rem;">No hay testimonios en esta categoría por el momento.</p>`;
            return;
        }

        grid.innerHTML = items.map(t => {
            if (t.tipo === "video_yt") {
                return `
                    <div class="tew-card" data-cat="${t.categoria}">
                        <div class="tew-video-box">
                            <img src="${t.thumbnail}" alt="${t.titulo}" class="tew-video-thumb" loading="lazy">
                            <span class="tew-video-tag"><i class="ph ph-video-camera"></i> ${t.duracion || 'Video'}</span>
                            <div class="tew-play-overlay" onclick="openTewModal('yt', '${t.youtubeId}')" title="Reproducir video de ${t.autor}">
                                <div class="tew-play-circle"><i class="ph-fill ph-play"></i></div>
                            </div>
                        </div>
                        <div class="tew-card-body">
                            <div class="tew-card-meta">
                                <span class="tew-prog-badge">${t.programa}</span>
                                <span class="tew-sede-text"><i class="ph ph-map-pin"></i> ${t.sede}</span>
                            </div>
                            <h4 class="tew-card-title">${t.titulo}</h4>
                            <p class="tew-card-desc">${t.descripcion}</p>
                            <div class="tew-card-footer">
                                <div class="tew-author-info">
                                    <div class="tew-avatar-circle">${t.autor.charAt(0)}</div>
                                    <span class="tew-author-name">${t.autor}</span>
                                </div>
                                <button type="button" onclick="openTewModal('yt', '${t.youtubeId}')" style="background:none;border:none;color:#687A61;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:0.3rem;font-size:0.84rem;">
                                    Ver testimonio <i class="ph ph-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else if (t.tipo === "video_mp4") {
                return `
                    <div class="tew-card" data-cat="${t.categoria}">
                        <div class="tew-video-box" style="background:#1b261e">
                            <video src="${t.videoUrl}#t=0.5" preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;opacity:0.85"></video>
                            <span class="tew-video-tag" style="background:rgba(82,99,76,0.9)"><i class="ph ph-film-slate"></i> Video Institucional</span>
                            <div class="tew-play-overlay" onclick="openTewModal('mp4', '${t.videoUrl}')" title="Reproducir video de ${t.autor}">
                                <div class="tew-play-circle"><i class="ph-fill ph-play"></i></div>
                            </div>
                        </div>
                        <div class="tew-card-body">
                            <div class="tew-card-meta">
                                <span class="tew-prog-badge">${t.programa}</span>
                                <span class="tew-sede-text"><i class="ph ph-map-pin"></i> ${t.sede}</span>
                            </div>
                            <h4 class="tew-card-title">${t.titulo}</h4>
                            <p class="tew-card-desc">${t.descripcion}</p>
                            <div class="tew-card-footer">
                                <div class="tew-author-info">
                                    <div class="tew-avatar-circle">${t.autor.charAt(0)}</div>
                                    <span class="tew-author-name">${t.autor}</span>
                                </div>
                                <button type="button" onclick="openTewModal('mp4', '${t.videoUrl}')" style="background:none;border:none;color:#687A61;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:0.3rem;font-size:0.84rem;">
                                    Ver video <i class="ph ph-play-circle"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                // Tarjeta de Reseña Escrita
                return `
                    <div class="tew-card" data-cat="${t.categoria}" style="background:linear-gradient(180deg, #FFFFFF 0%, #FAFAF9 100%);">
                        <div class="tew-card-body" style="padding:1.6rem;">
                            <div class="tew-card-meta">
                                <span class="tew-prog-badge" style="background:#ECFDF5;color:#047857;border-color:#A7F3D0">
                                    <i class="ph ph-seal-check"></i> Egresada Certificada
                                </span>
                                <span class="tew-sede-text"><i class="ph ph-map-pin"></i> ${t.sede}</span>
                            </div>
                            <div class="tew-stars-gold" style="margin-bottom:0.8rem">★★★★★</div>
                            <p class="tew-card-desc" style="font-style:italic;color:#334155;font-size:0.92rem;line-height:1.65;">
                                "${t.comentario}"
                            </p>
                            <div class="tew-card-footer" style="margin-top:auto">
                                <div class="tew-author-info">
                                    <div class="tew-avatar-circle">${t.avatar || t.autor.charAt(0)}</div>
                                    <div>
                                        <div class="tew-author-name">${t.autor}</div>
                                        <div style="font-size:0.75rem;color:#94A3B8">${t.programa} • ${t.ano}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }).join('');
    }

    // Inicializar render
    renderCards(categoria);

    // Event listeners para filtros
    if (showFilters) {
        const filterBtns = container.querySelectorAll(".tew-filter-btn");
        filterBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderCards(btn.getAttribute("data-cat"));
            });
        });
    }
}

// ── Control del Modal Global de Video ──
function openTewModal(tipo, source) {
    ensureTewDom();
    const modal = document.getElementById("tew-global-modal");
    const box = document.getElementById("tew-modal-player-box");
    if (!modal || !box) return;

    if (tipo === 'yt') {
        box.innerHTML = `<iframe src="https://www.youtube.com/embed/${source}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else if (tipo === 'mp4') {
        box.innerHTML = `<video src="${source}" controls autoplay style="width:100%;height:100%;"></video>`;
    }
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeTewModal() {
    const modal = document.getElementById("tew-global-modal");
    const box = document.getElementById("tew-modal-player-box");
    if (box) box.innerHTML = "";
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Cerrar con tecla Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTewModal();
});

// Exportar globalmente
window.TESTIMONIOS_ESTUDIANTES = TESTIMONIOS_ESTUDIANTES;
window.renderTestimoniosEscuelaWidget = renderTestimoniosEscuelaWidget;
window.openTewModal = openTewModal;
window.closeTewModal = closeTewModal;


import "./apply.css";
<<<<<<< Updated upstream
import { useState, useRef } from "react";
import Modal from './components/modal/modal'; // sube un nivel y entra a la carpeta modal
import { useEffect } from "react";   // si no lo tienes ya
import { postularUsuario } from './services/applyService';
=======
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import Modal from "./components/modal/Modal";
import { sanitizeText } from "../../utils/sanitizeText";


/* =====================================
   TIPOS Y CONFIGURACIÓN
===================================== */

type ApplicationForm = {
  nombre: string;
  rut: string;
  edad: string;
  correo: string;
  carrera: string;
  anioIngreso: string;
  anioMalla: string;
  disponibilidad: string;
  areas: string[];
  otroTexto: string;
  ayudantia: string;
  unirse: string;
  proyectos: string;
  redes: string;
  nombresMas: string;
  pitch: string;
  apodo: string;
};

type Errors = Record<string, string>;

const initialForm: ApplicationForm = {
  nombre: "",
  rut: "",
  edad: "",
  correo: "",
  carrera: "",
  anioIngreso: "",
  anioMalla: "",
  disponibilidad: "",
  areas: [],
  otroTexto: "",
  ayudantia: "",
  unirse: "",
  proyectos: "",
  redes: "",
  nombresMas: "",
  pitch: "",
  apodo: "",
};


const areas = [
  "Frontend",
  "Backend",
  "Aplicaciones móviles",
  "Robótica",
  "Inteligencia Artificial",
  "Diseño",
  "Videojuegos",
  "UX/UI",
  "Fotografía",
  "Desarrollo web",
  "Machine Learning",
  "Base de datos",
  "Modelado 3D",
  "Ilustración",
  "Carpintería",
  "Community Manager",
  "Electrónica",
  "Edición de video",
  "Ciberseguridad",
  "Otro",
];

const carreras = {
  "Campus Central": [
    "21047 Arquitectura",
    "21012 Contador Público y Auditor",
    "21033 Derecho",
    "21024 Diseño en Comunicación Visual",
    "21023 Diseño Industrial",
    "21074 Ingeniería Civil en Obras Civiles",
    "21087 Ingeniería Civil en Prevención de Riesgos y Medio Ambiente",
    "21032 Ingeniería en Construcción",
    "21053 Psicología",
    "21056 Química y Farmacia",
    "21034 Trabajo Social",
  ],
  "Campus Ñuñoa": [
    "21046 Bachillerato en Ciencias de la Ingeniería",
    "21071 Dibujante Proyectista",
    "21057 Ingeniería Civil Biomédica",
    "21075 Ingeniería Civil Electrónica",
    "21049 Ingeniería Civil en Ciencia de Datos",
    "21041 Ingeniería Civil en Computación Mención Informática",
    "21096 Ingeniería Civil en Mecánica",
    "21076 Ingeniería Civil Industrial",
    "21055 Ingeniería Civil Matemática",
    "21069 Ingeniería Civil Química",
    "21031 Ingeniería en Geomensura",
    "21030 Ingeniería en Informática",
    "21045 Ingeniería Industrial",
    "21073 Ingeniería en Biotecnología",
    "21054 Ingeniería en Alimentos",
    "21083 Química Industrial",
  ],
  "Campus Providencia": [
    "21089 Administración Pública",
    "21002 Bibliotecología y Documentación",
    "21048 Ingeniería Comercial",
    "21081 Ingeniería en Comercio Internacional",
    "21082 Ingeniería en Gestión Turística",
  ],
};

const añosIngreso = [
  "2015", "2016", "2017", "2018",
  "2019", "2020", "2021", "2022",
  "2023", "2024", "2025", "2026",
];

const añosMalla = [
  "1° Año", "2° Año", "3° Año",
  "4° Año", "5° Año", "6° Año",
];

const horasDisponibles = [
  "1 hora", "2 horas", "3 horas",
  "4 horas", "5 horas", "6 horas",
];

const pasos = [
  {
    titulo: "Sobre ti",
    descripcion: "Primero queremos conocer algunos datos personales.",
  },
  {
    titulo: "Tu perfil",
    descripcion: "Cuéntanos sobre tu trayectoria académica e intereses.",
  },
  {
    titulo: "Tus ideas",
    descripcion: "Queremos conocer tus motivaciones y proyectos.",
  },
  {
    titulo: "Tu personalidad",
    descripcion: "Unas últimas preguntas para conocerte mejor.",
  },
];
>>>>>>> Stashed changes

const preguntas = [
  {
    pregunta: "¿Solo pueden postular estudiantes de Ingeniería en Informática?",
    respuesta:
      "No, cualquier persona interesada en realizar proyectos de innovación puede unirse al club, independientemente de su carrera. Lo importante es tener ganas de aprender, colaborar y aportar con ideas creativas.",
  },
  {
    pregunta: "¿Necesito tener experiencia previa para ingresar al club?",
    respuesta:
      "No es necesario contar con experiencia previa. Nuestro objetivo es que los integrantes crezcan y se desarrollen dentro del club. Lo que más valoramos son las ganas de participar y comprometerse con las actividades.",
  },
];

/* =====================================
   FUNCIONES AUXILIARES
===================================== */

const formatRut = (value: string) => {
  let raw = value.replace(/[^0-9kK]/g, "").toUpperCase();

  raw = raw.slice(0, 9);

  if (raw.length <= 1) return raw;

  const body = raw.slice(0, -1);
  const dv = raw.slice(-1);

  const formattedBody = body.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    "."
  );

  return `${formattedBody}-${dv}`;
};

const validateRut = (rut: string) => {
  const clean = rut.replace(/[.-]/g, "").toUpperCase();

  if (!/^\d{7,8}[0-9K]$/.test(clean)) {
    return false;
  }

  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);

  let sum = 0;
  let multiplier = 2;

  for (let i = body.length - 1; i >= 0; i--) {
    sum += Number(body[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }

  const remainder = 11 - (sum % 11);

  const calculated =
    remainder === 11
      ? "0"
      : remainder === 10
        ? "K"
        : String(remainder);

  return calculated === dv;
};

const validateEmail = (email: string) => {
  return /^[a-z0-9]+(\.[a-z0-9]+)*@utem\.cl$/i.test(email);
};

/* =====================================
   VALIDACIÓN POR SECCIÓN
===================================== */

const validateStep = (
  step: number,
  data: ApplicationForm
): Errors => {
  const errors: Errors = {};

  if (step === 0) {
    if (!data.nombre.trim()) {
      errors.nombre = "Debes ingresar tu nombre.";
    }

    if (!data.rut.trim()) {
      errors.rut = "Debes ingresar tu RUT.";
    } else if (!validateRut(data.rut)) {
      errors.rut = "El RUT ingresado no es válido.";
    }

    const edad = Number(data.edad);

    if (!data.edad.trim()) {
      errors.edad = "Debes ingresar tu edad.";
    } else if (!Number.isInteger(edad) || edad < 18 || edad > 99) {
      errors.edad = "Debes tener al menos 18 años.";
    }

    if (!data.correo.trim()) {
      errors.correo = "Debes ingresar tu correo.";
    } else if (!validateEmail(data.correo)) {
      errors.correo = "Utiliza un correo institucional @utem.cl.";
    }
  }

  if (step === 1) {
    if (!data.carrera) {
      errors.carrera = "Selecciona tu carrera.";
    }

    if (!data.anioIngreso) {
      errors.anioIngreso = "Selecciona tu año de ingreso.";
    }

    if (!data.anioMalla) {
      errors.anioMalla = "Selecciona el año que cursas.";
    }

    if (!data.disponibilidad) {
      errors.disponibilidad = "Selecciona tu disponibilidad.";
    }

    if (data.areas.length !== 3) {
      errors.areas = "Debes seleccionar exactamente 3 áreas.";
    }

    if (data.areas.includes("Otro") && !data.otroTexto.trim()) {
      errors.otroTexto = "Debes especificar tu otra área de interés.";
    }
  }

  if (step === 2) {
    const fields = [
      "ayudantia",
      "unirse",
      "proyectos",
      "redes",
      "nombresMas",
    ] as const;

    fields.forEach((field) => {
      if (!data[field].trim()) {
        errors[field] = "Este campo es obligatorio.";
      }
    });
  }

  if (step === 3) {
    if (!data.pitch.trim()) {
      errors.pitch = "Debes escribir tu mini pitch.";
    }

    if (!data.apodo.trim()) {
      errors.apodo = "Debes ingresar un apodo.";
    }

  }

  return errors;
};

/* =====================================
   COMPONENTE PRINCIPAL
===================================== */

function Apply() {
<<<<<<< Updated upstream

  const refs = {
  nombre: useRef<HTMLInputElement>(null),
  rut: useRef<HTMLInputElement>(null),
  edad: useRef<HTMLInputElement>(null),
  correo: useRef<HTMLInputElement>(null),
  carrera: useRef<HTMLDivElement>(null),
  anioIngreso: useRef<HTMLDivElement>(null),
  anioMalla: useRef<HTMLDivElement>(null),
  disponibilidad: useRef<HTMLDivElement>(null),
  areas: useRef<HTMLDivElement>(null), // si es un bloque de checkboxes
  ayudantia: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  unirse: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  proyectos: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  redes: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  nombresMas: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  pitch: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  apodo: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  //emojiAnimal: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
  //momazo: useRef<HTMLTextAreaElement>(null), // si es un bloque de checkboxes
};
  //modal
  const [modalData, setModalData] = useState({
  isOpen: false,
  isSuccess: true,
  title: '',
  message: '',

});
  //Drop zone//
  const [files, setFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Abrir el selector al hacer click en el botón
  const handleClick = () => {
    inputRef.current?.click();
  };

  // Manejo de archivos seleccionados
  const handleFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  // Evento cuando seleccionas archivo manualmente
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  // Arrastrar y soltar
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

      // Estado para preguntas frecuentes
  const [abiertas, setAbiertas] = useState<number[]>([]);

  const togglePregunta = (index: number) => {
    if (abiertas.includes(index)) {
      setAbiertas(abiertas.filter((i) => i !== index));
    } else {
      setAbiertas([...abiertas, index]);
    }
  };


// Selectores

const [carrera, setCarrera] = useState("");
const [anioIngreso, setAnioIngreso] = useState("");
const [anioMalla, setAnioMalla] = useState("");
const [disponibilidad, setDisponibilidad] = useState("");

 // CAMPOS DE TEXTO
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [rut, setRut] = useState("");
  const [correo, setCorreo] = useState("");
  const [errorCorreo, setErrorCorreo] = useState("");

 // Otro campo
  const [otroChecked, setOtroChecked] = useState(false);
  const [otroTexto, setOtroTexto] = useState("");

 // Áreas seleccionadas
  const [areasSeleccionadas, setAreasSeleccionadas] = useState<string[]>([]);
  const areas = [
  "Frontend",
  "Backend",
  "Aplicaciones móviles",
  "Robótica",
  "Inteligencia Artificial",
  "Diseño",
  "Videojuegos",
  "UX/UI",
  "Fotografía",
  "Desarrollo web",
  "Machine Learning",
  "Base de datos",
  "Modelado 3D",
  "Ilustración",
  "Carpintería",
  "Community Manager",
  "Electrónica",
  "Edición de video",
  "Ciberseguridad",
  "Otro",
  ];

const selectCarrera = (valor: string) => setCarrera(valor);
const selectAnioIngreso = (valor: string) => setAnioIngreso(valor);
const selectAnioMalla = (valor: string) => setAnioMalla(valor);
const selectDisponibilidad = (valor: string) => setDisponibilidad(valor);

 // Handlers de inputs
    const handleNombreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let valor = e.target.value
    .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '')
    .replace(/\s{2,}/g, ' ');

  if (valor.trim().split(/\s+/).length > 4) {
    valor = valor.trim().split(/\s+/).slice(0, 4).join(' ');
  }

  setNombre(valor);
};

// edad//
const handleEdadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const valor = e.target.value.replace(/\D/g, '').slice(0, 2);
  setEdad(valor);
};

//rut//
const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let raw = e.target.value.replace(/\D/g, '');
  if (raw.length > 9) raw = raw.slice(0, 9);
  let formatted = raw.length > 1
    ? raw.slice(0, raw.length - 1) + '-' + raw.slice(-1)
    : raw;
  formatted = formatted.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  setRut(formatted);
};

// Manejo del input de correo
const handleCorreoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let valor = e.target.value.toLowerCase();

  // Si hay más de 2 partes por @, conservar solo la primera y la segunda
  const partes = valor.split("@");
  if (partes.length > 2) {
    valor = partes[0] + "@" + partes[1];
  }

  // Ahora separamos en antes y después del @ (si existe)
  const tieneArroba = valor.indexOf("@") !== -1;
  const [antesArroba, despuesArrobaRaw] = valor.split("@");

  // Permitir letras, números y puntos en la parte local
  let nuevaAntes = (antesArroba || "").replace(/[^a-z0-9.]/g, "");

  // Evitar múltiples puntos consecutivos
  nuevaAntes = nuevaAntes.replace(/\.{2,}/g, ".");

  // Evitar punto al inicio
  nuevaAntes = nuevaAntes.replace(/^\./, "");

  // Procesar la parte después de @ (mantenerla vacía si el usuario solo escribió '@')
  let nuevaDespues = "";
  if (tieneArroba) {
    // Si el usuario escribió '@' pero nada después, despuesArrobaRaw === "" (queremos conservar el @)
    // Permitimos solo letras en el dominio (utem.cl)
    nuevaDespues = (despuesArrobaRaw !== undefined) ? despuesArrobaRaw.replace(/[^a-z.]/g, "") : "";
    // También limitar a una sola ocurrencia de "utem.cl" parcial no es necesario aquí; la validación final lo hará
  }

  // Reconstruir: si había @, mantenerlo aunque nuevaDespues sea ""
  valor = nuevaAntes + (tieneArroba ? "@" + nuevaDespues : "");

  setCorreo(valor);
};




// Validar FUNCION//
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const nuevosErrores: {[key: string]: string} = {};

  // Nombre
  if (!nombre.trim()) nuevosErrores["nombre"] = "Debes ingresar tu nombre";

  // RUT
  const rutRegex = /^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/;
  if (!rut.trim()) {
    nuevosErrores["rut"] = "Debes ingresar tu RUT";
  } else if (!rutRegex.test(rut)) {
    nuevosErrores["rut"] = "Formato inválido. Ejemplo: 20.123.456-7";
  }

  // Edad
const edadTrim = edad.trim();
if (!edadTrim) {
  nuevosErrores["edad"] = "Debes ingresar tu edad";
} else {
  const edadNum = parseInt(edadTrim, 10);

  // Si quieres QUE SEA estrictamente mayor a 18 (es decir: 19,20,...)
  if (isNaN(edadNum) || edadNum < 18) {
    nuevosErrores["edad"] = "Debes ser mayor de 18 años";
  }}

// Correo UTEM válido: permite "nombre@utem.cl" o "nombre.apellido@utem.cl"
const correoRegex = /^[a-z0-9]+(\.[a-z0-9]+)*@utem\.cl$/i;

// Uso en handleSubmit
if (!correo.trim()) {
  nuevosErrores["correo"] = "Debes ingresar tu correo";
} else if (!correoRegex.test(correo)) {
  nuevosErrores["correo"] =
    "Correo inválido. Ejemplo: juan.perez@utem.cl o jcortesa@utem.cl";
}

  // Selectores
  if (!carrera) nuevosErrores["carrera"] = "Debes seleccionar tu carrera";
  if (!anioIngreso) nuevosErrores["anioIngreso"] = "Debes seleccionar tu año de ingreso";
  else if (!añosIngreso.includes(anioIngreso)) nuevosErrores["anioIngreso"] = "Selecciona un año dentro de los últimos 10 años o el actual";
  if (!anioMalla) nuevosErrores["anioMalla"] = "Debes seleccionar tu año que cursas";
  if (!disponibilidad) nuevosErrores["disponibilidad"] = "Debes seleccionar tu disponibilidad";

  // Áreas: exactamente 3
  if (areasSeleccionadas.length === 0) 
    nuevosErrores["areas"] = "Debes seleccionar al menos 1 área";

  // Textareas
  const textareas = ["ayudantia", "unirse", "proyectos", "redes", "nombresMas", "pitch"];
  textareas.forEach(id => {
    const valor = (document.getElementById(id) as HTMLTextAreaElement | null)?.value;
    if (!valor || !valor.trim()) nuevosErrores[id] = "Este campo es obligatorio";
=======
  const [form, setForm] = useState<ApplicationForm>({
    ...initialForm,
>>>>>>> Stashed changes
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [errores, setErrores] = useState<Errors>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const progress = ((currentStep + 1) / pasos.length) * 100;

  const updateField = <K extends keyof ApplicationForm>(
    field: K,
    value: ApplicationForm[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrores((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  /* =====================================
     ÁREAS DE INTERÉS
  ===================================== */

  const handleAreaChange = (area: string) => {
    setForm((prev) => {
      const selected = prev.areas.includes(area);

      let nuevasAreas: string[];

      if (selected) {
        nuevasAreas = prev.areas.filter((a) => a !== area);
      } else {
        if (prev.areas.length >= 3) {
          return prev;
        }

        nuevasAreas = [...prev.areas, area];
      }

      return {
        ...prev,
        areas: nuevasAreas,
        otroTexto: nuevasAreas.includes("Otro")
          ? prev.otroTexto
          : "",
      };
    });

    setErrores((prev) => ({
      ...prev,
      areas: "",
      otroTexto: "",
    }));
  };

  /* =====================================
     NAVEGACIÓN
  ===================================== */

  const handlePrevious = () => {
    setErrores({});

    setCurrentStep((prev) => Math.max(prev - 1, 0));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
    console.log("CONTINUAR PRESIONADO", {
    currentStep,
    formCompleto: form
  });

    const errors = validateStep(currentStep, form);

    setErrores(errors);

    const firstError = Object.keys(errors)[0];

    if (firstError) {
      requestAnimationFrame(() => {
        document.getElementById(firstError)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });

      return;
    }

    setCurrentStep((prev) => Math.min(prev + 1, 3));
    setErrores({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =====================================
     ENVÍO FINAL
  ===================================== */
  

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

      console.trace("¡SE EJECUTÓ HANDLE SUBMIT!", {
    currentStep
  });


    // El formulario solo se puede enviar desde la cuarta sección.
    if (currentStep !== 3) {
      return;
    }

    // Validar todas las secciones antes de abrir el modal.
    const allErrors = {
      ...validateStep(0, form),
      ...validateStep(1, form),
      ...validateStep(2, form),
      ...validateStep(3, form),
    };

    setErrores(allErrors);

    const firstError = Object.keys(allErrors)[0];

    if (firstError) {
      const stepByField: Record<string, number> = {
        nombre: 0,
        rut: 0,
        edad: 0,
        correo: 0,

        carrera: 1,
        anioIngreso: 1,
        anioMalla: 1,
        disponibilidad: 1,
        areas: 1,
        otroTexto: 1,

        ayudantia: 2,
        unirse: 2,
        proyectos: 2,
        redes: 2,
        nombresMas: 2,

        pitch: 3,
        apodo: 3,
      };

      const errorStep = stepByField[firstError] ?? 0;

      setCurrentStep(errorStep);

      setTimeout(() => {
        document.getElementById(firstError)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);

      return;
    }
      // Todas las validaciones fueron exitosas.
        setIsModalOpen(true);
          };


  /* =====================================
     CIERRE Y REINICIO DEL MODAL
  ===================================== */

  const resetForm = () => {
    setForm({ ...initialForm });
    setErrores({});
    setCurrentStep(0);
    setOpenFaq(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const timer = setTimeout(() => {
      setIsModalOpen(false);
      resetForm();
    }, 5000);

    return () => clearTimeout(timer);
  }, [isModalOpen]);

  /* =====================================
     HELPERS VISUALES
  ===================================== */

  const renderError = (field: string) => {
    if (!errores[field]) return null;

    return (
      <p className="error" role="alert">
        {errores[field]}
      </p>
    );
  };

  const renderCounter = (value: string, max: number) => (
    <div className="character-counter">
      {value.length}/{max} caracteres
    </div>
  );

  /* =====================================
     RENDER
  ===================================== */

  return (
    <>
      <main className="contenido">
        <section className="form-card">

          {/* HEADER */}

          <header className="form-header">
            <div className="form-brand">
              <span className="brand-name">ExDev</span>
              <span className="brand-label">
                CLUB DE INNOVACIÓN Y DESARROLLO
              </span>
            </div>

            <span className="form-tag">POSTULACIONES</span>

            <div className="form-intro">
              <span className="intro-eyebrow">
                HAGAMOS ALGO EXTRAORDINARIO
              </span>

              <h1>¡Queremos conocerte!</h1>

              <p>
                Queremos descubrir tus ideas, intereses y motivaciones.
                Cuéntanos un poco sobre ti y descubre todo lo que podemos
                construir juntos en ExDev.
              </p>

              <span className="time-estimate">
                <span>◷</span> Tiempo estimado: 5-7 minutos
              </span>
            </div>
          </header>

          {/* PROGRESO */}

          <div className="progress-section">
            <div className="progress-info">
              <span>Tu postulación</span>
              <strong>{Math.round(progress)}% completado</strong>
            </div>

<<<<<<< Updated upstream
            {/* Campo 8 */}
            <label>8. ¿En qué áreas te interesa participar o aprender?</label>
                <div ref={refs.areas} className="areas-container">
                {areas.map((area, i) => {
                    const selected = areasSeleccionadas.includes(area);
                    return (
                    <label key={i} className={`area-chip ${selected ? "selected" : ""}`}>
                        <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => handleAreaChange(area)}
                        />
                        <span className="chip-text">{area}</span>
                    </label>
                    );
                })}
=======
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="step-indicators">
              {pasos.map((paso, index) => (
                <div
                  key={paso.titulo}
                  className={`step-indicator ${
                    index === currentStep
                      ? "active"
                      : index < currentStep
                        ? "completed"
                        : ""
                  }`}
                >
                  <span className="step-number">
                    {index < currentStep ? "✓" : `0${index + 1}`}
                  </span>

                  <span className="step-name">{paso.titulo}</span>
>>>>>>> Stashed changes
                </div>
              ))}
            </div>
          </div>

          {/* FORMULARIO */}

          <form
            id="miFormulario"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="step-content">
              <div className="step-heading">
                <span className="step-kicker">
                  PASO 0{currentStep + 1} / 04
                </span>

                <h2>{pasos[currentStep].titulo}</h2>

                <p>{pasos[currentStep].descripcion}</p>
              </div>

              {/* =====================================
                  PASO 1: DATOS PERSONALES
              ===================================== */}

              {currentStep === 0 && (
                <div className="fields-grid">

                  <div className="form-field full-width" id="nombre">
                    <label htmlFor="nombre-input">
                      Nombre completo <span>*</span>
                    </label>

                    <input
                      id="nombre-input"
                      type="text"
                      autoComplete="name"
                      placeholder="Ej. Juan Pérez González"
                      value={form.nombre}
                      maxLength={100}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/[^\p{L}\s'-]/gu, "")
                          .replace(/\s{2,}/g, " ");

                        updateField("nombre", value);
                      }}
                    />

                    {renderError("nombre")}
                  </div>

                  <div className="form-field" id="rut">
                    <label htmlFor="rut-input">
                      RUT <span>*</span>
                    </label>

                    <input
                      id="rut-input"
                      type="text"
                      inputMode="text"
                      placeholder="12.345.678-9"
                      value={form.rut}
                      onChange={(e) =>
                        updateField("rut", formatRut(e.target.value))
                      }
                    />

                    {renderError("rut")}
                  </div>

                  <div className="form-field" id="edad">
                    <label htmlFor="edad-input">
                      Edad <span>*</span>
                    </label>

                    <input
                      id="edad-input"
                      type="text"
                      inputMode="numeric"
                      placeholder="Ej. 20"
                      maxLength={2}
                      value={form.edad}
                      onChange={(e) =>
                        updateField(
                          "edad",
                          e.target.value.replace(/\D/g, "").slice(0, 2)
                        )
                      }
                    />

                    {renderError("edad")}
                  </div>

                  <div className="form-field full-width" id="correo">
                    <label htmlFor="correo-input">
                      Correo institucional <span>*</span>
                    </label>

                    <input
                      id="correo-input"
                      type="email"
                      autoComplete="email"
                      placeholder="usuario@utem.cl"
                      value={form.correo}
                      maxLength={100}
                      onChange={(e) =>
                        updateField("correo", e.target.value.toLowerCase().trim())
                      }
                    />

                    <small className="field-help">
                      Utiliza tu correo institucional de la UTEM.
                    </small>

                    {renderError("correo")}
                  </div>
                </div>
              )}

              {/* =====================================
                  PASO 2: PERFIL ACADÉMICO
              ===================================== */}

              {currentStep === 1 && (
                <div className="fields-grid">

                  <div className="form-field full-width" id="carrera">
                    <label htmlFor="carrera-select">
                      Carrera / especialidad <span>*</span>
                    </label>

                    <select
                      id="carrera-select"
                      value={form.carrera}
                      onChange={(e) =>
                        updateField("carrera", e.target.value)
                      }
                    >
                      <option value="">Seleccionar carrera</option>

                      {Object.entries(carreras).map(([campus, lista]) => (
                        <optgroup key={campus} label={campus}>
                          {lista.map((carrera) => (
                            <option key={carrera} value={carrera}>
                              {carrera}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>

                    {renderError("carrera")}
                  </div>

                  <div className="form-field" id="anioIngreso">
                    <label htmlFor="ingreso-select">
                      Año de ingreso <span>*</span>
                    </label>

                    <select
                      id="ingreso-select"
                      value={form.anioIngreso}
                      onChange={(e) =>
                        updateField("anioIngreso", e.target.value)
                      }
                    >
                      <option value="">Seleccionar año</option>

                      {añosIngreso.map((año) => (
                        <option key={año} value={año}>
                          {año}
                        </option>
                      ))}
                    </select>

                    {renderError("anioIngreso")}
                  </div>

                  <div className="form-field" id="anioMalla">
                    <label htmlFor="malla-select">
                      Año que cursas actualmente <span>*</span>
                    </label>

                    <select
                      id="malla-select"
                      value={form.anioMalla}
                      onChange={(e) =>
                        updateField("anioMalla", e.target.value)
                      }
                    >
                      <option value="">Seleccionar año</option>

                      {añosMalla.map((año) => (
                        <option key={año} value={año}>
                          {año}
                        </option>
                      ))}
                    </select>

                    {renderError("anioMalla")}
                  </div>

                  <div className="form-field full-width" id="areas">
                    <div className="field-heading">
                      <label>
                        ¿En qué áreas te interesa participar o aprender?
                        <span> *</span>
                      </label>

                      <span className="selection-count">
                        {form.areas.length}/3
                      </span>
                    </div>

                    <p className="field-help">
                      Selecciona exactamente tres áreas que te interesen.
                    </p>

                    <div className="areas-grid">
                      {areas.map((area) => {
                        const selected = form.areas.includes(area);
                        const disabled =
                          !selected && form.areas.length >= 3;

                        return (
                          <label
                            key={area}
                            className={`area-chip ${
                              selected ? "selected" : ""
                            } ${disabled ? "disabled" : ""}`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              disabled={disabled}
                              onChange={() => handleAreaChange(area)}
                            />

                            <span className="custom-check">
                              {selected ? "✓" : ""}
                            </span>

                            <span>{area}</span>
                          </label>
                        );
                      })}
                    </div>

                    {renderError("areas")}

                    {form.areas.includes("Otro") && (
                      <div className="other-field" id="otroTexto">
                        <label htmlFor="otro-input">
                          ¿Qué otra área te interesa? <span>*</span>
                        </label>

                        <input
                          id="otro-input"
                          type="text"
                          placeholder="Especifica tu área de interés"
                          value={form.otroTexto}
                          maxLength={100}
                          onChange={(e) =>
                            updateField("otroTexto", e.target.value)
                          }
                        />

                        {renderError("otroTexto")}
                      </div>
                    )}
                  </div>

                  <div className="form-field full-width" id="disponibilidad">
                    <label htmlFor="disponibilidad-select">
                      ¿Cuántas horas semanales puedes dedicar al club?
                      <span> *</span>
                    </label>

                    <select
                      id="disponibilidad-select"
                      value={form.disponibilidad}
                      onChange={(e) =>
                        updateField("disponibilidad", e.target.value)
                      }
                    >
                      <option value="">Seleccionar disponibilidad</option>

                      {horasDisponibles.map((hora) => (
                        <option key={hora} value={hora}>
                          {hora}
                        </option>
                      ))}
                    </select>

                    {renderError("disponibilidad")}
                  </div>
                </div>
              )}

              {/* =====================================
                  PASO 3: MOTIVACIONES
              ===================================== */}

              {currentStep === 2 && (
                <div className="fields-grid single-column">

                  <div className="form-field" id="ayudantia">
                    <label htmlFor="ayudantia-input">
                      ¿Fuiste o eres ayudante en algún ramo? <span>*</span>
                    </label>

                    <p className="field-help">
                      Si no lo has sido, ¿te gustaría serlo? Cuéntanos brevemente.
                    </p>

                    <textarea
                      id="ayudantia-input"
                      placeholder="Cuéntanos tu experiencia..."
                      value={form.ayudantia}
                      maxLength={1000}
                      onChange={(e) =>
                        updateField(
                          "ayudantia",
                          sanitizeText(e.target.value)
                        )
                      }
                    />

                    {renderCounter(form.ayudantia, 1000)}
                    {renderError("ayudantia")}
                  </div>

                  <div className="form-field" id="unirse">
                    <label htmlFor="unirse-input">
                      ¿Por qué quieres unirte a ExDev? <span>*</span>
                    </label>

                    <p className="field-help">
                      Cuéntanos tus motivaciones, expectativas y qué te gustaría lograr.
                    </p>

                    <textarea
                      id="unirse-input"
                      placeholder="Me gustaría unirme porque..."
                      value={form.unirse}
                      maxLength={1000}
                      onChange={(e) =>
                        updateField("unirse", sanitizeText(e.target.value))
                      }
                    />

                    {renderCounter(form.unirse, 1000)}
                    {renderError("unirse")}
                  </div>

                  <div className="form-field" id="proyectos">
                    <label htmlFor="proyectos-input">
                      ¿Tienes algún proyecto en mente que te gustaría desarrollar?
                      <span> *</span>
                    </label>

                    <p className="field-help">
                      Queremos conocer tus ideas. No importa si están en borrador.
                    </p>

                    <textarea
                      id="proyectos-input"
                      placeholder="Tengo una idea para..."
                      value={form.proyectos}
                      maxLength={1500}
                      onChange={(e) =>
                        updateField(
                          "proyectos",
                          sanitizeText(e.target.value)
                        )
                      }
                    />

                    {renderCounter(form.proyectos, 1500)}
                    {renderError("proyectos")}
                  </div>

                  <div className="form-field" id="redes">
                    <label htmlFor="redes-input">
                      ¿Tienes algún portafolio que quieras compartir?
                      <span> *</span>
                    </label>

                    <p className="field-help">
                      Github, Instagram, Behance, LinkedIn u otros enlaces.
                    </p>

                    <textarea
                      id="redes-input"
                      placeholder="https://github.com/usuario"
                      value={form.redes}
                      maxLength={1000}
                      onChange={(e) =>
                        updateField(
                          "redes",
                          sanitizeText(e.target.value, ":/@")
                        )
                      }
                    />

                    {renderCounter(form.redes, 1000)}
                    {renderError("redes")}
                  </div>

                  <div className="form-field" id="nombresMas">
                    <label htmlFor="nombresMas-input">
                      ¿Te estás postulando con alguien más? Déjanos sus nombres.
                      <span> *</span>
                    </label>

                    <textarea
                      id="nombresMas-input"
                      placeholder="Nombre de tus compañeros..."
                      value={form.nombresMas}
                      maxLength={500}
                      onChange={(e) =>
                        updateField(
                          "nombresMas",
                          sanitizeText(e.target.value)
                        )
                      }
                    />

                    {renderCounter(form.nombresMas, 500)}
                    {renderError("nombresMas")}
                  </div>
                </div>
              )}

              {/* =====================================
                  PASO 4: PERSONALIDAD
              ===================================== */}

              {currentStep === 3 && (
                <div className="fields-grid single-column">

                  <div className="form-field" id="pitch">
                    <label htmlFor="pitch-input">
                      Describe un mini pitch sobre ti. <span>*</span>
                    </label>

                    <p className="field-help">
                      Cuéntanos quién eres, qué te motiva y qué te gusta hacer
                      en tu tiempo libre.
                    </p>

                    <textarea
                      id="pitch-input"
                      placeholder="¡Hola! Soy..."
                      value={form.pitch}
                      maxLength={500}
                      onChange={(e) =>
                        updateField("pitch", sanitizeText(e.target.value))
                      }
                    />

                    {renderCounter(form.pitch, 500)}
                    {renderError("pitch")}
                  </div>

                  <div className="form-field" id="apodo">
                    <label htmlFor="apodo-input">
                      ¿Qué apodo o nombre prefieres que utilicemos?
                      <span> *</span>
                    </label>

                    <input
                      id="apodo-input"
                      type="text"
                      placeholder="Ej. Juanito"
                      value={form.apodo}
                      maxLength={50}
                      onChange={(e) =>
                        updateField("apodo", e.target.value)
                      }
                    />

                    {renderError("apodo")}
                  </div>
                </div>
              )}

              {/* NAVEGACIÓN */}

              <div className="form-navigation">

                {currentStep > 0 ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handlePrevious}
                  >
                    ← Anterior
                  </button>
                ) : (
                  <span />
                )}

                {currentStep !== 3 ? (
  <button
    type="button"
    className="btn-primary"
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      handleNext();
    }}
  >
    Continuar →
  </button>
) : (
                  <button
                    type="submit"
                    className="btn-primary btn-submit"
                  >
                    Enviar postulación <span>→</span>
                  </button>
                )}

              </div>

              <p className="required-note">
                * Campos obligatorios
              </p>
            </div>
          </form>

          {/* =====================================
              PREGUNTAS FRECUENTES
          ===================================== */}

          <section className="faq-section">
            <div className="faq-heading">
              <span className="intro-eyebrow">¿TIENES DUDAS?</span>

              <h2>Preguntas frecuentes</h2>

              <p>
                Resuelve tus dudas antes de formar parte de ExDev.
              </p>
            </div>

            <div className="faq-list">
              {preguntas.map((item, index) => (
                <details
                  key={index}
                  className="faq-item"
                  open={openFaq === index}
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) {
                      setOpenFaq(index);
                    } else if (openFaq === index) {
                      setOpenFaq(null);
                    }
                  }}
                >
                  <summary>
                    <span>{item.pregunta}</span>
                    <span className="faq-arrow">⌄</span>
                  </summary>

                  <div className="faq-answer">
                    <p>{item.respuesta}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* FOOTER */}

          <footer className="form-footer">
            <span>Hecho con creatividad por ExDev</span>
            <span>© ExDev</span>
          </footer>

        </section>
      </main>

      {/* MODAL */}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedMedia={selectedMedia}
      />
    </>
  );
}

export default Apply;

<script setup>
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  Layers3,
  PlayCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users2,
  Workflow,
} from 'lucide-vue-next';

const navLinks = [
  { href: '#overview', label: 'Resumen' },
  { href: '#scope', label: 'Alcance' },
  { href: '#modules', label: 'Módulos' },
  { href: '#stack', label: 'Tecnología' },
];

const stats = [
  { value: '2D + 3D', label: 'visualización integrada' },
  { value: 'Normativa', label: 'validación técnica' },
  { value: 'SaaS', label: 'arquitectura modular' },
];

const overviewCards = [
  {
    icon: Compass,
    title: 'Objetivo del proyecto',
    text: 'Centralizar planificación espacial, validación normativa y estimación inicial en una sola plataforma web.',
  },
  {
    icon: ShieldCheck,
    title: 'Enfoque técnico',
    text: 'Combinar reglas de validación, gestión de datos y visualización para apoyar decisiones de diseño y revisión.',
  },
  {
    icon: ClipboardList,
    title: 'Uso académico y práctico',
    text: 'Exponer el flujo completo del proyecto con una interfaz clara para explicar su alcance, módulos y valor.',
  },
];

const scopeItems = [
  { title: 'Planificación espacial', text: 'Modelado de recintos, control de superficies y apoyo a decisiones de distribución.' },
  { title: 'Validación normativa', text: 'Revisión de reglas y restricciones que permiten detectar inconsistencias en el proyecto.' },
  { title: 'Estimación de costos', text: 'Base para cálculo de materiales, costos y desgloses asociados a la propuesta.' },
  { title: 'Gestión de proyectos', text: 'Organización de trabajos, acceso a estados del sistema y seguimiento de información relevante.' },
];

const modules = [
  { title: 'Workspace', tag: 'Core', text: 'Entorno principal para construir y revisar la propuesta espacial.' },
  { title: 'Dashboard', tag: 'Gestión', text: 'Vista de proyectos, acceso rápido y monitoreo de trabajo.' },
  { title: 'Analytics', tag: 'Análisis', text: 'Resumen de actividad, datos agregados y lectura de comportamiento del sistema.' },
  { title: 'SIEC Place', tag: 'Extensión', text: 'Capa de publicación y conexión con actores externos del ecosistema.' },
];

const workflow = [
  { step: '01', title: 'Definir el espacio', text: 'Se modela la base del proyecto y se establecen las condiciones iniciales.' },
  { step: '02', title: 'Validar y estimar', text: 'El sistema revisa la información espacial y habilita el cálculo asociado.' },
  { step: '03', title: 'Visualizar resultados', text: 'La propuesta se muestra con una interfaz que facilita análisis y presentación.' },
];

const audience = [
  { title: 'Arquitectura', text: 'Permite comunicar organización espacial, distribución y criterios de diseño.' },
  { title: 'Ingeniería', text: 'Apoya la revisión de criterios técnicos, medición y validación del proceso.' },
  { title: 'Construcción', text: 'Facilita mostrar alcances, costos preliminares y estructura del proyecto.' },
];

const technology = [
  { label: 'Frontend', value: 'Vue 3 + Vite + Tailwind' },
  { label: 'Estado', value: 'Pinia' },
  { label: 'Rutas', value: 'Vue Router' },
  { label: 'Visualización', value: 'Three.js + GSAP' },
  { label: 'Backend', value: 'FastAPI' },
  { label: 'Persistencia', value: 'PostgreSQL' },
];

const highlights = [
  { icon: Ruler, title: 'Medición y control', text: 'El sistema trabaja con superficies, espacios y validaciones para mantener coherencia entre idea y ejecución.' },
  { icon: BarChart3, title: 'Base de estimación', text: 'La lógica del proyecto conecta unidades, materiales y valores para obtener una lectura de costo inicial.' },
  { icon: Users2, title: 'Trabajo colaborativo', text: 'La estructura del producto facilita que el equipo exponga, revise y continúe el proyecto de forma ordenada.' },
];
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#07111f] text-white">
    <section class="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-12 pt-8 lg:px-10 lg:pb-16 lg:pt-10">
      <div class="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.16),transparent_34%),radial-gradient(circle_at_left,rgba(16,42,67,0.24),transparent_30%)]"></div>

      <header class="flex flex-col gap-5 border-b border-white/10 pb-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-3">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f59e0b] text-[#07111f] shadow-lg shadow-amber-500/20">
            <Building2 class="h-5 w-5" />
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">SIEC</p>
            <p class="text-sm font-medium text-white/70">Intelligent Construction Estimation System</p>
          </div>
        </div>

        <nav class="flex flex-wrap items-center gap-2">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/40 hover:bg-amber-500/10 hover:text-white"
          >
            {{ link.label }}
          </a>
        </nav>
      </header>

      <div class="grid flex-1 items-center gap-10 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-18">
        <section class="space-y-8">
          <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300 shadow-sm backdrop-blur">
            <Sparkles class="h-4 w-4 text-amber-300" />
            <span>Presentación institucional del proyecto</span>
          </div>

          <div class="space-y-5">
            <h1 class="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Plataforma para planificación, validación y estimación de proyectos constructivos.
            </h1>
            <p class="max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              SIEC integra visualización 2D y 3D, revisión normativa y estimación de costos para apoyar el desarrollo de proyectos en un entorno web moderno.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row">
            <a href="#overview" class="inline-flex items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-6 py-3.5 text-sm font-semibold text-[#07111f] shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fbbf24]">
              Ver resumen
              <ArrowRight class="h-4 w-4" />
            </a>
            <a href="#modules" class="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10">
              <PlayCircle class="h-4 w-4" />
              Revisar módulos
            </a>
          </div>

          <div class="grid gap-4 sm:grid-cols-3">
            <article v-for="stat in stats" :key="stat.label" class="rounded-2xl border border-white/10 bg-white/6 p-4 shadow-sm backdrop-blur">
              <p class="text-2xl font-semibold text-white">{{ stat.value }}</p>
              <p class="mt-1 text-sm text-white/68">{{ stat.label }}</p>
            </article>
          </div>
        </section>

        <section class="relative">
          <div class="absolute inset-0 -z-10 rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] shadow-[0_30px_80px_rgba(0,0,0,0.28)] ring-1 ring-white/10"></div>
          <div class="grid gap-4 rounded-[2rem] border border-white/10 bg-[#0d1a2d]/90 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur sm:p-6">
            <div class="rounded-3xl bg-[#102a43] p-6 text-white ring-1 ring-white/10">
              <p class="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300/90">Resumen del proyecto</p>
              <p class="mt-3 max-w-md text-2xl font-semibold leading-tight text-white">Una interfaz de presentación que explica con claridad el propósito, alcance y estructura del sistema.</p>
              <div class="mt-6 flex flex-wrap gap-3 text-sm text-white/82">
                <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1">Arquitectura</span>
                <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1">Estimación</span>
                <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1">Normativa</span>
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
              <article class="rounded-2xl border border-white/10 bg-[#081222] p-5 shadow-sm">
                <div class="flex items-center gap-3">
                  <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-300/10">
                    <Layers3 class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-white">Flujo institucional</p>
                    <p class="text-xs text-white/55">Lectura simple del producto</p>
                  </div>
                </div>
                <ul class="mt-4 space-y-2 text-sm text-white/74">
                  <li class="flex gap-2"><CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><span>Modelado del espacio y datos de entrada.</span></li>
                  <li class="flex gap-2"><CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><span>Validación y lectura técnica del proyecto.</span></li>
                  <li class="flex gap-2"><CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><span>Salida visual para exposición y análisis.</span></li>
                </ul>
              </article>

              <article class="rounded-2xl border border-white/10 bg-[#081222] p-5 shadow-sm">
                <div class="flex items-center gap-3">
                  <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-300/10">
                    <Workflow class="h-5 w-5" />
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-white">Estructura modular</p>
                    <p class="text-xs text-white/55">Módulos conectados entre sí</p>
                  </div>
                </div>
                <p class="mt-4 text-sm leading-6 text-white/74">
                  El sistema se organiza en componentes que separan visualización, gestión, análisis y extensión para facilitar su evolución.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section id="overview" class="mx-auto w-full max-w-7xl px-6 pb-6 lg:px-10">
      <div class="grid gap-4 md:grid-cols-3">
        <article v-for="item in overviewCards" :key="item.title" class="rounded-3xl border border-amber-200/20 bg-gradient-to-br from-[#f59e0b] to-[#d97706] p-6 shadow-lg shadow-amber-950/15">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/15">
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h2 class="mt-5 text-xl font-semibold text-white">{{ item.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-white/90">{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section id="scope" class="mx-auto w-full max-w-7xl px-6 pb-6 pt-10 lg:px-10">
      <div class="flex items-end justify-between gap-4 pb-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">Alcance</p>
          <h2 class="mt-2 text-3xl font-semibold text-white">Qué abarca SIEC</h2>
        </div>
        <p class="max-w-xl text-sm leading-6 text-white/68">La landing resume el alcance funcional del proyecto para que se entienda su aporte en una sola visita.</p>
      </div>

      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article v-for="item in scopeItems" :key="item.title" class="rounded-3xl border border-white/10 bg-[#0d1a2d] p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-white/72">{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section id="modules" class="mx-auto w-full max-w-7xl px-6 pb-6 pt-10 lg:px-10">
      <div class="flex items-end justify-between gap-4 pb-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">Módulos</p>
          <h2 class="mt-2 text-3xl font-semibold text-white">Componentes principales</h2>
        </div>
        <p class="max-w-xl text-sm leading-6 text-white/68">La composición muestra los bloques del sistema que sostienen la experiencia del usuario y la lógica del proyecto.</p>
      </div>

      <div class="grid gap-4 lg:grid-cols-4">
        <article v-for="module in modules" :key="module.title" class="rounded-3xl border border-amber-200/20 bg-gradient-to-br from-[#102a43] to-[#07111f] p-6 shadow-lg shadow-black/20">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{{ module.tag }}</p>
          <h3 class="mt-3 text-lg font-semibold text-white">{{ module.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-white/74">{{ module.text }}</p>
        </article>
      </div>
    </section>

    <section class="mx-auto w-full max-w-7xl px-6 pb-8 pt-10 lg:px-10">
      <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="rounded-[2rem] border border-white/10 bg-[#0d1a2d] p-6 shadow-sm sm:p-8">
          <p class="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">Flujo</p>
          <h2 class="mt-2 text-3xl font-semibold text-white">Cómo se presenta el proyecto</h2>
          <div class="mt-6 space-y-4">
            <article v-for="item in workflow" :key="item.step" class="flex gap-4 rounded-2xl border border-white/10 bg-[#081222] p-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-sm font-semibold text-amber-300 ring-1 ring-amber-300/10">
                {{ item.step }}
              </div>
              <div>
                <h3 class="text-lg font-semibold text-white">{{ item.title }}</h3>
                <p class="mt-1 text-sm leading-6 text-white/72">{{ item.text }}</p>
              </div>
            </article>
          </div>
        </div>

        <div class="space-y-4">
          <article class="rounded-[2rem] bg-[#f59e0b] p-6 text-[#07111f] shadow-lg shadow-amber-950/15">
            <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#07111f]/60">Público objetivo</p>
            <h2 class="mt-2 text-3xl font-semibold">Arquitectura, ingeniería y construcción</h2>
            <p class="mt-3 text-sm leading-6 text-[#07111f]/84">
              La landing está escrita para que se entienda el proyecto sin depender de explicación adicional: muestra qué resuelve, cómo se organiza y qué módulos lo componen.
            </p>
          </article>

          <div class="grid gap-4 sm:grid-cols-3">
            <article v-for="item in audience" :key="item.title" class="rounded-3xl border border-white/10 bg-[#081222] p-5 shadow-sm">
              <p class="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{{ item.title }}</p>
              <p class="mt-3 text-sm leading-6 text-white/72">{{ item.text }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section id="stack" class="mx-auto w-full max-w-7xl px-6 pb-10 pt-6 lg:px-10">
      <div class="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div class="rounded-[2rem] bg-gradient-to-r from-[#f59e0b] to-[#d97706] px-6 py-8 text-[#07111f] shadow-lg shadow-amber-950/15 sm:px-8">
          <p class="text-xs font-semibold uppercase tracking-[0.24em] text-[#07111f]/60">Tecnología</p>
          <h2 class="mt-2 text-3xl font-semibold">Stack del proyecto</h2>
          <p class="mt-3 text-sm leading-6 text-[#07111f]/82">
            La propuesta combina frontend moderno, visualización 3D, backend API y persistencia relacional para sostener el producto completo.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <article v-for="tech in technology" :key="tech.label" class="rounded-3xl border border-white/10 bg-[#0d1a2d] p-5 shadow-sm">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{{ tech.label }}</p>
            <p class="mt-2 text-sm leading-6 text-white">{{ tech.value }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="highlights" class="mx-auto w-full max-w-7xl px-6 pb-10 pt-4 lg:px-10">
      <div class="grid gap-4 md:grid-cols-3">
        <article v-for="item in highlights" :key="item.title" class="rounded-3xl border border-amber-200/20 bg-[#102a43] p-6 shadow-lg shadow-black/20">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-300/10">
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h2 class="mt-5 text-xl font-semibold text-white">{{ item.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-white/72">{{ item.text }}</p>
        </article>
      </div>
    </section>

    <footer class="mx-auto w-full max-w-7xl px-6 pb-10 pt-2 lg:px-10">
      <div class="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>SIEC · Intelligent Construction Estimation System</p>
        <div class="flex flex-wrap gap-4">
          <span>Landing institucional</span>
          <span>Proyecto académico</span>
          <span>Arquitectura modular</span>
        </div>
      </div>
    </footer>
  </main>
</template>
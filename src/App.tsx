/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Layout, 
  Cpu, 
  Zap, 
  Users, 
  Target, 
  BarChart3, 
  Settings, 
  Workflow, 
  Database,
  CheckCircle2,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

// --- Components ---

const TechnicalLabel = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-brand-blue/60 font-mono ${className}`}>
    <div className="w-1 h-1 bg-brand-blue rounded-full animate-pulse" />
    {children}
  </div>
);

const SectionHeading = ({ number, title, subtitle }: { number: string, title: string, subtitle?: string }) => (
  <div className="mb-12">
    <TechnicalLabel className="mb-4">{number} • {subtitle || "Sección"}</TechnicalLabel>
    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-brand-creme leading-none">
      {title}
    </h2>
  </div>
);

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = "" }: CardProps) => (
  <div className={`border-technical bg-glass p-8 rounded-sm relative overflow-hidden group ${className}`}>
    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-blue opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-brand-blue opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-brand-blue opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-blue opacity-0 group-hover:opacity-100 transition-opacity" />
    {children}
  </div>
);

// --- Sections ---

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-24 relative technical-grid overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/imagenes/pitch-pablo.jpeg" 
          alt="Pablo Méndez Pitch" 
          className="w-full h-full object-cover object-center brightness-[0.3] contrast-[1.1] blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/20 to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl relative z-10"
      >
        <h1 className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-[0.9] mb-8">
          Pablo Méndez <br />
          <span className="text-brand-blue glow-blue">Executions.</span>
        </h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-end">
          <div>
            <p className="text-xl md:text-2xl text-brand-creme/80 leading-relaxed mb-8">
              Pablo es un diseñador y pensador estratégico que se enfoca en transformar problemas complejos en sistemas escalables que mejoran la ejecución minorista, la eficiencia operativa y la visibilidad de la marca en el punto de venta.
            </p>
            <a 
              href="#approach"
              className="group flex items-center gap-4 bg-brand-blue text-brand-black px-8 py-4 rounded-sm font-bold uppercase tracking-widest text-base hover:bg-white transition-all w-fit"
            >
              Explora mi enfoque
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-12 left-6 md:left-24 flex items-center gap-4 z-10">
        <TechnicalLabel>Origen • Diseño Estratégico</TechnicalLabel>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 right-6 md:right-24 text-brand-blue/40 z-10"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const ValueProposition = () => {
  const values = [
    {
      icon: <Layout className="text-brand-blue" size={40} />,
      title: "Pensamiento de Diseño",
      desc: "Traduciendo problemas complejos del retail en soluciones claras e intuitivas que resuenan con los consumidores."
    },
    {
      icon: <Workflow className="text-brand-blue" size={40} />,
      title: "Pensamiento Sistémico",
      desc: "Construyendo estructuras robustas que se escalan sin problemas a través de múltiples tiendas, canales y regiones."
    },
    {
      icon: <Zap className="text-brand-blue" size={40} />,
      title: "Mentalidad de Ejecución",
      desc: "Asegurando que los conceptos de alto nivel funcionen realmente en el mundo real, desde la fábrica hasta el estante minorista."
    }
  ];

  return (
    <section id="approach" className="py-32 px-6 md:px-24 bg-brand-black-2 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <img 
          src="/imagenes/pablo.jpeg" 
          alt="Retail Design Background" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10">
        <SectionHeading number="001" title="Lo que me hace diferente" subtitle="Propuesta de Valor" />
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i}>
              <Card>
                <div className="mb-6">{v.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
                <p className="text-brand-creme/60 leading-relaxed">{v.desc}</p>
              </Card>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 border-technical bg-brand-blue/5 rounded-sm">
          <p className="text-xl md:text-2xl font-medium text-center italic">
            "Mi fortaleza es conectar la creatividad con la eficiencia operativa y el impacto empresarial medible."
          </p>
        </div>

        {/* Automation Systems Integrated */}
        <div id="automation" className="mt-32 pt-32 border-t border-brand-blue/10">
          <div className="mb-12">
            <TechnicalLabel className="mb-4">Sistemas de Automatización</TechnicalLabel>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-creme">
              Construyendo sistemas que escalan
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div key="project-01">
              <Card className="flex flex-col h-full">
                <TechnicalLabel className="mb-6">Proyecto 01</TechnicalLabel>
                <h4 className="text-2xl font-bold mb-4">Automatización de Planogramas Paramétricos</h4>
                <p className="text-brand-creme/60 mb-8 flex-grow">
                  Un flujo de trabajo paramétrico desarrollado en Rhino + Grasshopper para generar automáticamente planogramas minoristas y diseños de productos basados en datos estructurados. Reduce el trabajo manual en un 70% mientras mejora la precisión.
                </p>
                <div className="grid grid-cols-3 gap-4 h-64">
                  <div className="border-technical bg-brand-black-3 overflow-hidden rounded-sm relative group">
                    <img 
                      src="/imagenes/Planimetrias-antes.jpg" 
                      alt="Estado Inicial" 
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-[10px] uppercase tracking-widest text-brand-blue font-mono">Estado Inicial</span>
                    </div>
                  </div>
                  <div className="border-technical bg-brand-black-3 overflow-hidden rounded-sm relative group">
                    <img 
                      src="/imagenes/sistema-parametrico.jpg" 
                      alt="Interfaz del Sistema Paramétrico" 
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-[10px] uppercase tracking-widest text-brand-blue font-mono">Vista del Sistema</span>
                    </div>
                  </div>
                  <div className="border-technical bg-brand-black-3 overflow-hidden rounded-sm relative group">
                    <img 
                      src="/imagenes/planimetrias-despues.jpg" 
                      alt="Resultado de Automatización" 
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-[10px] uppercase tracking-widest text-brand-blue font-mono">Resultado Generado</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            <div key="project-02">
              <Card className="flex flex-col h-full">
                <TechnicalLabel className="mb-6">Proyecto 02</TechnicalLabel>
                <h4 className="text-2xl font-bold mb-4">Flujo de Trabajo de Propuestas de Mobiliario Minorista</h4>
                <p className="text-brand-creme/60 mb-8 flex-grow">
                  Un sistema estructurado para generar rápidamente propuestas de mobiliario minorista combinando componentes de diseño modular, reduciendo el tiempo de producción y mejorando la eficiencia en equipos globales.
                </p>
                <div className="h-64 border-technical bg-brand-black-3 overflow-hidden rounded-sm relative group">
                  <img 
                    src="/imagenes/Visualización del flujo.png" 
                    alt="Flujo de Trabajo de Mobiliario" 
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-brand-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] uppercase tracking-widest text-brand-blue font-mono">Visualización del Flujo</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhoIWorkWith = () => {
  const groups = [
    {
      title: "Equipos de Marketing",
      desc: "Transformando campañas globales en estrategias de ejecución efectivas y localizadas para el punto de venta."
    },
    {
      title: "Trade Marketing",
      desc: "Enfocado en la ejecución, visibilidad de exhibidores y maximización de la presencia de marca en tienda."
    },
    {
      title: "Equipos de Operaciones",
      desc: "Gestionando implementaciones minoristas a gran escala a través de múltiples canales con consistencia."
    },
    {
      title: "Proveedores",
      desc: "Gestión y seguimiento de la ejecución de displays para tiendas."
    }
  ];

  return (
    <section id="collaboration" className="py-32 px-6 md:px-24">
      <SectionHeading number="002" title="Público objetivo" subtitle="Colaboración" />
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          {groups.map((g, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="text-brand-blue font-mono text-sm mt-1">[{i + 1}]</div>
              <div>
                <h4 className="text-xl font-bold mb-2">{g.title}</h4>
                <p className="text-brand-creme/60">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-brand-black-3 p-8 border-technical rounded-sm flex flex-col justify-center overflow-hidden">
          <TechnicalLabel className="mb-4">Experiencia en el Dominio</TechnicalLabel>
          <div className="aspect-video bg-brand-black-4 border-technical flex items-center justify-center relative group overflow-hidden">
            <img 
              src="/imagenes/publico-objetivo.jpg" 
              alt="Experiencia en el Dominio" 
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-transparent group-hover:bg-brand-black/60 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] uppercase tracking-widest text-brand-blue font-mono bg-brand-black/80 px-3 py-1">Visualización de Sistemas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ImpactStrategy = () => {
  const steps = [
    {
      title: "Entender el sistema",
      desc: "Analizando el entorno minorista, el flujo de clientes y la estructura de merchandising para encontrar puntos de apalancamiento."
    },
    {
      title: "Simplificar la ejecución",
      desc: "Diseñando soluciones que son claras, modulares y escalables en miles de tiendas."
    },
    {
      title: "Medir y optimizar",
      desc: "Usando datos y retroalimentación del mundo real desde el punto de venta para mejorar continuamente la ejecución."
    }
  ];

  return (
    <section id="strategy" className="py-32 px-6 md:px-24 bg-brand-black-4 technical-grid">
      <SectionHeading number="003" title="Cómo creo impacto" subtitle="Estrategia de Posicionamiento" />
      
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-brand-blue/20 hidden md:block" />
        
        <div className="space-y-16">
          {steps.map((s, i) => (
            <div key={i} className="relative md:pl-16">
              <div className="absolute left-0 top-0 w-8 h-8 bg-brand-black border-technical rounded-full flex items-center justify-center z-10 hidden md:flex">
                <div className="w-2 h-2 bg-brand-blue rounded-full" />
              </div>
              <div className="max-w-2xl">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-brand-blue uppercase tracking-tighter">{s.title}</h3>
                <p className="text-lg text-brand-creme/70 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-4">
        {["Visibilidad de Exhibidores", "Presencia de Marca", "Diseño Escalable"].map((tag, i) => (
          <div key={i} className="border-technical p-4 text-center text-[12px] uppercase tracking-widest text-brand-creme/50">
            {tag}
          </div>
        ))}
      </div>
    </section>
  );
};

const Execution = () => {
  return (
    <section id="execution" className="py-32 px-6 md:px-24">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div>
          <SectionHeading number="004" title="Cómo convierto las ideas en realidad" subtitle="Ejecución" />
          <div className="space-y-6 text-lg text-brand-creme/70">
            <p>Gestionando y coordinando proveedores y procesos de producción para asegurar que la intención del diseño nunca se pierda en la traducción.</p>
            <p>Traduciendo conceptos de alto nivel en materiales minoristas fabricables que equilibran costo, durabilidad e impacto de marca.</p>
            <p>Asegurando calidad y consistencia a través de múltiples implementaciones, independientemente de la escala o complejidad del despliegue.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-square bg-brand-black-2 border-technical flex flex-col items-center justify-center p-6 text-center">
            <Settings className="text-brand-blue mb-4" size={48} />
            <span className="text-xs uppercase tracking-widest">Coordinación de Proveedores</span>
          </div>
          <div className="aspect-square bg-brand-black-2 border-technical flex flex-col items-center justify-center p-6 text-center">
            <Database className="text-brand-blue mb-4" size={48} />
            <span className="text-xs uppercase tracking-widest">Especificaciones de Material</span>
          </div>
          <div className="aspect-square bg-brand-black-2 border-technical flex flex-col items-center justify-center p-6 text-center">
            <Users className="text-brand-blue mb-4" size={48} />
            <span className="text-xs uppercase tracking-widest">Alineación de Equipos</span>
          </div>
          <div className="aspect-square bg-brand-black-2 border-technical flex flex-col items-center justify-center p-6 text-center">
            <BarChart3 className="text-brand-blue mb-4" size={48} />
            <span className="text-xs uppercase tracking-widest">Control de Calidad</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const RetailExperience = () => {
  const metrics = [
    { label: "Intervenciones en PDV", value: "30+" },
    { label: "Materiales POP Desarrollados", value: "50+" },
    { label: "Cabezales Minoristas", value: "45" },
    { label: "Implementaciones SIS", value: "3" },
    { label: "Campañas Estratégicas", value: "3" },
    { label: "Proveedores Regionales", value: "5+" },
  ];

  const images = [
    { src: "/imagenes/canal-tradicional.jpeg", alt: "Mueble canal tradicional", label: "Mobiliario de Canal Tradicional" },
    { src: "/imagenes/canal-moderno.jpeg", alt: "Mueble canal moderno", label: "Mobiliario de Canal Moderno" },
    { src: "/imagenes/planimetria-ker.jpeg", alt: "Planimetria Kerastase", label: "Planograma de Kérastase" },
    { src: "/imagenes/carrito.jpeg", alt: "Carrito gloss", label: "Carrito de Lanzamiento Gloss" },
    { src: "/imagenes/mesa-gloss.jpg", alt: "Mesa Gloss", label: "Mesa de Lanzamiento Gloss" },
    { src: "/imagenes/torre-vcs.jpg", alt: "Cabecera VCS", label: "Cabezal Vitamino Color Spectrum" },
    { src: "/imagenes/pdg-arm.jpg", alt: "Cabecera L’Oréal Professionnel", label: "Cabezal L’Oréal Professionnel" },
    { src: "/imagenes/pdg-redken.jpg", alt: "Cabecera Redken", label: "Cabezal Redken" },
  ];

  return (
    <section id="experience" className="py-32 px-6 md:px-24 bg-brand-black-3">
      <SectionHeading number="005" title="Ejecución Real a Escala" subtitle="Experiencia Profesional" />
      
      <div className="mb-16">
        <TechnicalLabel className="mb-4">Rol • L’Oréal Groupe</TechnicalLabel>
        <h3 className="text-2xl md:text-3xl font-bold mb-6">
          Pasante de Visual Merchandising y Planeación de Tiendas <br />
          <span className="text-brand-blue/80 text-xl md:text-2xl">División de Productos Profesionales</span>
        </h3>
        <p className="text-lg text-brand-creme/70 max-w-3xl leading-relaxed">
          Demostrando capacidad de ejecución en el mundo real en entornos minoristas, coordinación de proveedores e implementación de puntos de venta a gran escala. Conectando diseño, operaciones e impacto empresarial.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-24">
        {metrics.map((m, i) => (
          <div key={i} className="border-technical p-6 text-center bg-brand-black-4">
            <div className="text-4xl font-bold text-brand-blue mb-2">{m.value}</div>
            <div className="text-[12px] uppercase tracking-widest text-brand-creme/50">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, i) => (
          <div key={i} className="group relative overflow-hidden border-technical bg-brand-black-2 aspect-[4/3]">
            <img 
              src={img.src} 
              alt={img.alt} 
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <TechnicalLabel className="mb-1 text-[10px]">{img.label}</TechnicalLabel>
              <div className="text-sm font-bold uppercase tracking-tighter">{img.alt}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-grow bg-brand-blue/20" />
          <h4 className="text-2xl font-bold uppercase tracking-widest text-brand-blue">Logros Clave</h4>
          <div className="h-px flex-grow bg-brand-blue/20" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            "Contribución a 3 campañas estratégicas: Kérastase, Vitamino Color Spectrum y Lanzamiento de Gloss.",
            "Adaptación técnica de activos para factibilidad de producción y alineación con proveedores.",
            "Coordinación con más de 5 proveedores regionales para el desarrollo de materiales y logística.",
            "Coordinación de diseño para 60 cabezales minoristas en Aruma Perú (L'Oréal Professionnel y Redken).",
            "Implementación de 3 conceptos Shop-in-Shop (SIS) en todo el Perú.",
            "Transformación de los procesos de planogramación utilizando sistemas paramétricos."
          ].map((item, i) => (
            <div key={i} className="group relative p-8 border-technical bg-brand-black-4 hover:bg-brand-blue/5 transition-all duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-blue/20 group-hover:bg-brand-blue transition-colors" />
              <div className="text-brand-blue font-mono text-sm mb-4">LOG_0{i + 1}</div>
              <p className="text-xl md:text-2xl font-medium text-brand-creme leading-tight">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Mindset = () => {
  const points = [
    "Mejora Continua",
    "Resolución de Problemas Estructurada",
    "Eficiencia Operativa",
    "Colaboración Creativo-Empresarial"
  ];

  return (
    <section id="mindset" className="py-32 px-6 md:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeading number="006" title="Cómo pienso sobre el trabajo" subtitle="Mentalidad" />
        
        <div className="flex flex-col gap-8">
          {/* Imagen Principal */}
          <div className="aspect-video bg-brand-black-2 border-technical overflow-hidden relative group">
            <img 
              src="/imagenes/pablo.jpeg" 
              alt="Mentalidad Estratégica" 
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-blue/10 mix-blend-overlay" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-brand-black/40">
              <span className="text-xs uppercase tracking-[0.4em] text-brand-blue font-mono bg-brand-black px-4 py-2 border border-brand-blue/30">Enfoque Sistémico</span>
            </div>
          </div>

          {/* Cajas de Texto más pequeñas debajo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {points.map((p, i) => (
              <div key={i} className="p-4 border-technical bg-glass text-sm font-bold uppercase tracking-tighter hover:bg-brand-blue hover:text-brand-black transition-all cursor-default flex items-center justify-center text-center min-h-[80px]">
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-32 px-6 md:px-24 bg-brand-black-3 border-t border-brand-blue/10">
      <div className="max-w-4xl">
        <TechnicalLabel className="mb-8">Declaración</TechnicalLabel>
        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-12">
          Por qué esto <span className="text-brand-blue">importa.</span>
        </h2>
        <p className="text-xl md:text-2xl text-brand-creme/80 leading-relaxed mb-12">
          Pablo busca ayudar a las organizaciones a mejorar la ejecución minorista, los sistemas operativos y la presencia de marca en entornos reales, asegurando que las ideas se traduzcan en un impacto medible.
        </p>
        
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mb-12">
          <a 
            href="mailto:pablo.op10@gmail.com"
            className="group flex items-center gap-4 bg-brand-blue text-brand-black px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-lg hover:bg-white transition-all w-fit"
          >
            Contactanos
            <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
          </a>
          
          <div className="border-l-4 border-brand-blue pl-8 py-4">
            <p className="text-xl md:text-2xl font-bold italic text-brand-creme">
              “El diseño no se trata solo de ideas; se trata de construir sistemas que funcionen a escala.”
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-32 pt-12 border-t border-brand-blue/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xs uppercase tracking-[0.3em] text-brand-creme/40">
          © 2026 Pablo Méndez • Diseñador de Sistemas Estratégicos
        </div>
        <div className="flex gap-8 text-sm uppercase tracking-widest text-brand-creme/60">
          <a href="#" className="hover:text-brand-blue transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Portafolio</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Contacto</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 100], ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.8)"]);
  const headerBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);

  return (
    <main className="bg-brand-black text-brand-creme selection:bg-brand-blue selection:text-brand-black">
      <motion.header 
        style={{ backgroundColor: headerBg, backdropFilter: headerBlur }}
        className="fixed top-0 left-0 right-0 z-40 px-6 md:px-24 py-8 md:py-12 flex justify-between items-center transition-all"
      >
        <a href="#" className="text-xl font-bold tracking-tighter uppercase hover:text-brand-blue transition-colors">
          Pablo Méndez
        </a>
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-brand-blue transition-colors"
        >
          Menú <Menu size={24} />
        </button>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black flex flex-col items-center justify-center p-6 overflow-hidden"
          >
            <div className="absolute inset-0 z-0">
              <img 
                src="/imagenes/pablo.jpeg" 
                alt="Pablo Méndez Menú Fondo" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/70" />
            </div>

            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-12 right-6 md:right-24 text-brand-blue z-10"
            >
              <X size={40} />
            </button>
            <nav className="text-center space-y-8 relative z-10">
              {["Enfoque", "Colaboración", "Estrategia", "Ejecución", "Experiencia", "Mentalidad"].map((item, i) => {
                const hrefs: Record<string, string> = {
                  "Enfoque": "#approach",
                  "Colaboración": "#collaboration",
                  "Estrategia": "#strategy",
                  "Ejecución": "#execution",
                  "Experiencia": "#experience",
                  "Mentalidad": "#mindset"
                };
                return (
                  <motion.a 
                    key={i}
                    href={hrefs[item]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-4xl md:text-6xl font-bold tracking-tighter hover:text-brand-blue transition-colors"
                  >
                    {item}
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <Hero />
      <ValueProposition />
      <WhoIWorkWith />
      <ImpactStrategy />
      <Execution />
      <RetailExperience />
      <Mindset />
      <Footer />
    </main>
  );
}

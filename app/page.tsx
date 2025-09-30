'use client'

import React, { useState } from 'react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-20">
      {/* Logo and Brand */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">AL</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-gray-900 leading-tight">Aflojale a la Toti</span>
          <span className="text-xs text-gray-600">Leonel Lombardo</span>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        <a href="#servicios" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
          Servicios
        </a>
        <a href="#casos-exito" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
          Casos de Éxito
        </a>
        <a href="#estrategias" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
          Estrategias
        </a>
        <a href="#blog" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
          Blog
        </a>
        <a href="#nosotros" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200">
          Nosotros
        </a>
        <a href="#contacto" className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
          Contacto
        </a>
      </div>

      {/* Mobile Hamburger Button */}
      <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
        <svg className="w-6 h-6 text-gray-700" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  <div className="md:hidden hidden bg-white border-t border-gray-200">
    <div className="px-4 pt-2 pb-4 space-y-2">
      <a href="#servicios" className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg font-medium transition-colors duration-200">
        Servicios
      </a>
      <a href="#casos-exito" className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg font-medium transition-colors duration-200">
        Casos de Éxito
      </a>
      <a href="#estrategias" className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg font-medium transition-colors duration-200">
        Estrategias
      </a>
      <a href="#blog" className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg font-medium transition-colors duration-200">
        Blog
      </a>
      <a href="#nosotros" className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg font-medium transition-colors duration-200">
        Nosotros
      </a>
      <a href="#contacto" className="block px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-center rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
        Contacto
      </a>
    </div>
  </div>
</nav>
      
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden">
  {/* Animated Background Elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-300/10 rounded-full blur-3xl"></div>
  </div>

  {/* Navigation */}
  <nav className="relative z-20 container mx-auto px-6 py-6 flex items-center justify-between">
    <div className="flex items-center space-x-2">
      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-rose-600 rounded-lg flex items-center justify-center transform -rotate-12">
        <span className="text-white font-black text-xl transform rotate-12">AL</span>
      </div>
      <div>
        <div className="font-black text-gray-900 text-lg leading-tight">Aflojale a la Toti</div>
        <div className="text-xs text-orange-600 font-semibold">Leonel Lombardo</div>
      </div>
    </div>
    <button className="px-6 py-2 bg-white/80 backdrop-blur-sm text-gray-900 font-semibold rounded-full hover:bg-white transition-all shadow-lg hover:shadow-xl">
      Contacto
    </button>
  </nav>

  {/* Hero Content */}
  <div className="relative z-10 container mx-auto px-6 pt-12 pb-20">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <div className="space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-full font-bold text-sm shadow-lg">
          <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
          <span>Marketing que Rompe Barreras</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black text-gray-900 leading-none">
            AFLOJALE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600">
              A LA TOTI
            </span>
          </h1>
          <div className="flex items-center space-x-3">
            <div className="h-1 w-16 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"></div>
            <p className="text-xl font-bold text-gray-700">con Leonel Lombardo</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-xl text-gray-700 leading-relaxed max-w-xl">
          Estrategias de marketing <span className="font-bold text-orange-600">explosivas y auténticas</span> que liberan el verdadero potencial de tu marca. Sin filtros, sin límites, solo resultados que transforman.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 py-6">
          <div className="space-y-1">
            <div className="text-4xl font-black text-gray-900">250+</div>
            <div className="text-sm text-gray-600 font-semibold">Campañas Lanzadas</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-black text-gray-900">3.5M</div>
            <div className="text-sm text-gray-600 font-semibold">Alcance Mensual</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-black text-gray-900">180%</div>
            <div className="text-sm text-gray-600 font-semibold">ROI Promedio</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4">
          <button className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2">
            <span>Desata Tu Potencial</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <button className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-900 font-bold rounded-full hover:bg-white hover:shadow-xl transition-all duration-300 border-2 border-gray-200">
            Ver Casos de Éxito
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="flex items-center space-x-6 pt-4">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 border-2 border-white"></div>
            ))}
          </div>
          <div className="text-sm">
            <div className="font-bold text-gray-900">+500 marcas transformadas</div>
            <div className="text-gray-600">en toda Latinoamérica</div>
          </div>
        </div>
      </div>

      {/* Right Content - Visual Element */}
      <div className="relative lg:h-[700px] flex items-center justify-center">
        {/* Decorative Circles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[500px] h-[500px] border-4 border-orange-200 rounded-full animate-spin-slow"></div>
          <div className="absolute w-[400px] h-[400px] border-4 border-rose-200 rounded-full animate-spin-reverse"></div>
        </div>
        
        {/* Center Card */}
        <div className="relative z-10 bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl max-w-md transform hover:scale-105 transition-transform duration-500">
          <div className="space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-rose-600 rounded-2xl flex items-center justify-center transform -rotate-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">Estrategia Personalizada</h3>
              <p className="text-gray-600 leading-relaxed">
                Cada marca tiene su propia voz. Creamos campañas que resuenan con tu audiencia y generan conexiones reales.
              </p>
            </div>
            <div className="space-y-3">
              {['Branding Explosivo', 'Social Media con Impacto', 'Contenido que Convierte'].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-rose-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 right-10 bg-white rounded-2xl p-4 shadow-xl animate-float">
          <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
            +350%
          </div>
          <div className="text-xs font-semibold text-gray-600">Engagement</div>
        </div>
        
        <div className="absolute bottom-20 left-10 bg-white rounded-2xl p-4 shadow-xl animate-float-delayed">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-bold text-gray-900">En Vivo Ahora</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style jsx>{`
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes spin-reverse {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
    @keyframes float-delayed {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-15px); }
    }
    .animate-spin-slow {
      animation: spin-slow 20s linear infinite;
    }
    .animate-spin-reverse {
      animation: spin-reverse 15s linear infinite;
    }
    .animate-float {
      animation: float 3s ease-in-out infinite;
    }
    .animate-float-delayed {
      animation: float-delayed 3s ease-in-out infinite 1s;
    }
    .delay-700 {
      animation-delay: 700ms;
    }
  `}</style>
</div>
      
      {/* Services Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Transformá Tu Cuerpo con <span className="text-orange-600">Aflojale a la Toti</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Leonel Lombardo te ofrece un sistema completo de entrenamiento personalizado que se adapta a tu vida
      </p>
    </div>

    {/* Services Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {/* Service 1 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-orange-600">
        <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Coaching Personalizado Online</h3>
        <p className="text-gray-600 mb-4">
          Acceso directo a Leonel Lombardo para guiarte en cada paso de tu transformación. Recibí feedback personalizado y ajustes en tiempo real.
        </p>
        <ul className="space-y-2">
          <li className="flex items-start">
            <svg className="w-5 h-5 text-orange-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Sesiones 1 a 1 con Leonel</span>
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-orange-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Respuestas rápidas a tus consultas</span>
          </li>
        </ul>
      </div>

      {/* Service 2 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-blue-600">
        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Programas Dinámicos Adaptativos</h3>
        <p className="text-gray-600 mb-4">
          Rutinas de entrenamiento que evolucionan con vos. Aflojale a la Toti - Leonel Lombardo ajusta tu programa según tu progreso y objetivos.
        </p>
        <ul className="space-y-2">
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Entrenamientos flexibles</span>
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Progresión inteligente</span>
          </li>
        </ul>
      </div>

      {/* Service 3 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-green-600">
        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Guía Nutricional Personalizada</h3>
        <p className="text-gray-600 mb-4">
          Planes de alimentación diseñados para tus metas específicas. Con Aflojale a la Toti aprendés a comer bien sin sacrificios extremos.
        </p>
        <ul className="space-y-2">
          <li className="flex items-start">
            <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Planes adaptados a tu estilo de vida</span>
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-green-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700">Recetas prácticas y deliciosas</span>
          </li>
        </ul>
      </div>

      {/* Service 4 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-purple-600 md:col-span-2 lg:col-span-3">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Comunidad y Metodología Probada</h3>
            <p className="text-gray-600 mb-4">
              Unite a la comunidad de Aflojale a la Toti - Leonel Lombardo y experimentá el poder del apoyo grupal. Nuestra metodología de transformación ha ayudado a cientos de personas a alcanzar sus objetivos.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">Grupo privado de apoyo</span>
              </div>
              <div className="flex items-start">
                <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">Accountability semanal</span>
              </div>
              <div className="flex items-start">
                <svg className="w-5 h-5 text-purple-600 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">Resultados comprobados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* CTA */}
    <div className="text-center bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl p-8 md:p-12 shadow-xl">
      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
        ¿Listo para tu Transformación?
      </h3>
      <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
        Empezá hoy con Aflojale a la Toti - Leonel Lombardo y descubrí el método que cambiará tu vida
      </p>
      <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
        Comenzar Ahora
      </button>
    </div>
  </div>
</section>
      
      {/* Testimonials Section */}
      <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">
        Lo Que Dicen Nuestros Clientes
      </h2>
      <p className="text-xl text-slate-600">
        Testimonios reales de profesionales del marketing
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Testimonial 1 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://i.pravatar.cc/150?img=33"
            alt="María Fernández"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-lg text-slate-900">María Fernández</h3>
            <p className="text-slate-600 text-sm">Directora de Marketing Digital</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-slate-700 leading-relaxed">
          "Aflojale a la Toti - Leonel Lombardo transformó completamente nuestra estrategia de contenido. Su enfoque creativo y auténtico nos ayudó a conectar con nuestra audiencia de una manera que nunca imaginamos. ¡Resultados increíbles!"
        </p>
      </div>

      {/* Testimonial 2 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Carlos Mendoza"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-lg text-slate-900">Carlos Mendoza</h3>
            <p className="text-slate-600 text-sm">CEO de Agencia Creativa</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-slate-700 leading-relaxed">
          "Trabajar con Aflojale a la Toti - Leonel Lombardo fue un cambio de juego para nuestras campañas. Su capacidad para generar engagement orgánico y crear contenido viral es excepcional. ROI superó todas las expectativas."
        </p>
      </div>

      {/* Testimonial 3 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://i.pravatar.cc/150?img=47"
            alt="Ana Rodríguez"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-lg text-slate-900">Ana Rodríguez</h3>
            <p className="text-slate-600 text-sm">Gerente de Social Media</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-slate-700 leading-relaxed">
          "Aflojale a la Toti - Leonel Lombardo entiende perfectamente el pulso de las redes sociales. Nuestro engagement aumentó un 300% en tres meses. Su estilo único y profesionalismo son incomparables en la industria."
        </p>
      </div>
    </div>
  </div>
</section>
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Company Info */}
      <div className="col-span-1 md:col-span-2 lg:col-span-1">
        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
          Aflojale a la Toti
        </h3>
        <p className="text-sm text-gray-300 mb-2">Leonel Lombardo</p>
        <p className="text-sm text-gray-400">
          Estrategias de marketing innovadoras que impulsan tu marca al siguiente nivel.
        </p>
      </div>

      {/* Contact Info */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Contacto</h4>
        <ul className="space-y-3 text-sm text-gray-300">
          <li className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            info@aflojalealatoti.com
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            +54 11 1234-5678
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Buenos Aires, Argentina
          </li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Servicios</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li><a href="#" className="hover:text-yellow-400 transition-colors">Marketing Digital</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition-colors">Redes Sociales</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition-colors">Branding</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition-colors">Consultoría</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition-colors">Publicidad</a></li>
        </ul>
      </div>

      {/* Social Media */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
        <div className="flex space-x-4">
          <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-gray-900 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-gray-900 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
          <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-gray-900 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
            </svg>
          </a>
          <a href="#" className="bg-white/10 hover:bg-yellow-400 hover:text-gray-900 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
        <div className="mt-6">
          <a href="#" className="inline-block bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 font-semibold px-6 py-2 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
            Contáctanos
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
      <p>&copy; {new Date().getFullYear()} Aflojale a la Toti - Leonel Lombardo. Todos los derechos reservados.</p>
    </div>
  </div>
</footer>
    </main>
  )
}
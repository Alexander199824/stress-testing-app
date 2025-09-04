import React, { useState, useEffect } from 'react';
import { Users, BookOpen, GraduationCap, Server, Clock, TrendingUp } from 'lucide-react';

const UMGSalamaTest = () => {
  const [metrics, setMetrics] = useState({
    estudiantes: 0,
    profesores: 0,
    cursos: 0,
    solicitudesTotal: 0,
    tiempoRespuesta: 0,
    errores: 0,
    sesionesActivas: 1,
    ultimaActualizacion: new Date().toLocaleTimeString()
  });

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([
    { id: 1, nombre: 'Ingeniería en Sistemas', creditos: 200, estudiantes: 45 },
    { id: 2, nombre: 'Administración de Empresas', creditos: 180, estudiantes: 38 },
    { id: 3, nombre: 'Contaduría Pública', creditos: 190, estudiantes: 32 },
    { id: 4, nombre: 'Derecho', creditos: 220, estudiantes: 28 },
    { id: 5, nombre: 'Psicología', creditos: 200, estudiantes: 25 }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastOperation, setLastOperation] = useState('');

  // Simulación de actividad universitaria
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        estudiantes: Math.max(0, prev.estudiantes + Math.floor(Math.random() * 5) - 2),
        profesores: Math.max(0, prev.profesores + Math.floor(Math.random() * 3) - 1),
        sesionesActivas: Math.max(1, prev.sesionesActivas + Math.floor(Math.random() * 10) - 5),
        ultimaActualizacion: new Date().toLocaleTimeString()
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Función para simular operaciones del sistema universitario
  const simulateUniversityOperation = (operation, endpoint) => {
    const startTime = Date.now();
    setIsLoading(true);
    
    return new Promise((resolve) => {
      const latency = Math.random() * 1200 + 200; // Latencia más variable para simular base de datos
      
      setTimeout(() => {
        const endTime = Date.now();
        const responseTime = endTime - startTime;
        
        setMetrics(prev => ({
          ...prev,
          solicitudesTotal: prev.solicitudesTotal + 1,
          tiempoRespuesta: Math.round((prev.tiempoRespuesta + responseTime) / 2),
          errores: Math.random() > 0.85 ? prev.errores + 1 : prev.errores,
          ultimaActualizacion: new Date().toLocaleTimeString()
        }));
        
        setIsLoading(false);
        setLastOperation(`${operation} - ${responseTime}ms`);
        resolve({ success: true, responseTime, operation, endpoint });
      }, latency);
    });
  };

  // Operaciones del sistema universitario
  const handleGetStudents = async () => {
    await simulateUniversityOperation('Consultar Estudiantes', '/api/umg/estudiantes');
    const mockStudents = Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      carnet: `UMG${2024}${String(i + 1).padStart(3, '0')}`,
      nombre: `Estudiante ${i + 1}`,
      carrera: courses[i % courses.length].nombre,
      semestre: Math.floor(Math.random() * 10) + 1,
      activo: Math.random() > 0.2
    }));
    setStudents(mockStudents);
    setMetrics(prev => ({ ...prev, estudiantes: mockStudents.length }));
  };

  const handleGetCourses = async () => {
    await simulateUniversityOperation('Consultar Cursos', '/api/umg/cursos');
    setMetrics(prev => ({ ...prev, cursos: courses.length }));
  };

  const handleEnrollStudent = async () => {
    await simulateUniversityOperation('Inscribir Estudiante', '/api/umg/inscripciones');
    const newStudent = {
      id: students.length + 1,
      carnet: `UMG${2024}${String(students.length + 1).padStart(3, '0')}`,
      nombre: `Nuevo Estudiante ${students.length + 1}`,
      carrera: courses[Math.floor(Math.random() * courses.length)].nombre,
      semestre: 1,
      activo: true
    };
    setStudents(prev => [...prev, newStudent]);
    setMetrics(prev => ({ ...prev, estudiantes: prev.estudiantes + 1 }));
  };

  const handleGetGrades = async () => {
    await simulateUniversityOperation('Consultar Notas', '/api/umg/notas');
  };

  const handleGetSchedule = async () => {
    await simulateUniversityOperation('Consultar Horarios', '/api/umg/horarios');
  };

  const handlePayments = async () => {
    await simulateUniversityOperation('Procesar Pagos', '/api/umg/pagos');
  };

  const handleLibrarySystem = async () => {
    await simulateUniversityOperation('Sistema Biblioteca', '/api/umg/biblioteca');
  };

  const handleAcademicReports = async () => {
    await simulateUniversityOperation('Reportes Académicos', '/api/umg/reportes');
  };

  // Generar carga pesada simulando consultas complejas de base de datos
  const generateHeavyDatabaseLoad = () => {
    const startTime = Date.now();
    
    // Simular consultas pesadas de base de datos
    for (let i = 0; i < 50000; i++) {
      Math.sqrt(Math.random() * 1000000);
      if (i % 1000 === 0) {
        // Simular consulta SQL compleja
        const fakeQuery = `SELECT * FROM estudiantes WHERE carrera_id IN (${Math.random()})`;
      }
    }
    
    const endTime = Date.now();
    setLastOperation(`Consulta BD Pesada - ${endTime - startTime}ms`);
    
    setMetrics(prev => ({
      ...prev,
      solicitudesTotal: prev.solicitudesTotal + 1,
      tiempoRespuesta: prev.tiempoRespuesta + 500
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 via-indigo-900 to-purple-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header UMG Salamá */}
        <header className="text-center mb-8 bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap size={48} className="mr-4 text-yellow-400" />
            <div>
              <h1 className="text-4xl font-bold mb-2">🎓 UMG Salamá</h1>
              <p className="text-xl opacity-90">Sistema de Pruebas de Carga - Universidad Mariano Gálvez</p>
              <p className="text-sm opacity-75 mt-2">Campus Salamá, Baja Verapaz</p>
            </div>
          </div>
          
          {isLoading && (
            <div className="mt-4 text-sm animate-pulse">
              ⚡ Procesando en el sistema universitario...
            </div>
          )}
          {lastOperation && (
            <div className="mt-2 text-sm opacity-75">
              📊 Última operación: {lastOperation}
            </div>
          )}
        </header>

        {/* Métricas del Sistema Universitario */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-blue-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-blue-500/30">
            <Users size={24} className="mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-blue-400">{metrics.estudiantes}</div>
            <div className="text-sm opacity-75">Estudiantes</div>
          </div>
          
          <div className="bg-green-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-green-500/30">
            <BookOpen size={24} className="mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-green-400">{metrics.profesores}</div>
            <div className="text-sm opacity-75">Profesores</div>
          </div>
          
          <div className="bg-yellow-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-yellow-500/30">
            <GraduationCap size={24} className="mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-yellow-400">{courses.length}</div>
            <div className="text-sm opacity-75">Carreras</div>
          </div>
          
          <div className="bg-purple-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-purple-500/30">
            <Server size={24} className="mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-purple-400">{metrics.solicitudesTotal}</div>
            <div className="text-sm opacity-75">Solicitudes</div>
          </div>
          
          <div className="bg-orange-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-orange-500/30">
            <Clock size={24} className="mx-auto mb-2 text-orange-400" />
            <div className="text-2xl font-bold text-orange-400">{metrics.tiempoRespuesta}ms</div>
            <div className="text-sm opacity-75">Respuesta</div>
          </div>
          
          <div className="bg-red-500/20 p-4 rounded-xl backdrop-blur-lg text-center border border-red-500/30">
            <TrendingUp size={24} className="mx-auto mb-2 text-red-400" />
            <div className="text-2xl font-bold text-red-400">{metrics.sesionesActivas}</div>
            <div className="text-sm opacity-75">Sesiones</div>
          </div>
        </div>

        {/* Panel de Control del Sistema Universitario */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Gestión Académica */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <BookOpen className="mr-2" size={24} />
              📚 Gestión Académica
            </h3>
            <div className="space-y-3">
              <button 
                onClick={handleGetStudents}
                className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg transition-colors flex items-center justify-center"
                disabled={isLoading}
              >
                <Users className="mr-2" size={16} />
                Consultar Estudiantes
              </button>
              <button 
                onClick={handleGetCourses}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg transition-colors flex items-center justify-center"
                disabled={isLoading}
              >
                <BookOpen className="mr-2" size={16} />
                Consultar Cursos
              </button>
              <button 
                onClick={handleEnrollStudent}
                className="w-full bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                ➕ Inscribir Estudiante
              </button>
              <button 
                onClick={handleGetGrades}
                className="w-full bg-yellow-600 hover:bg-yellow-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                📊 Consultar Notas
              </button>
            </div>
          </div>

          {/* Servicios Universitarios */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Server className="mr-2" size={24} />
              🏛️ Servicios UMG
            </h3>
            <div className="space-y-3">
              <button 
                onClick={handleGetSchedule}
                className="w-full bg-indigo-600 hover:bg-indigo-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                📅 Sistema de Horarios
              </button>
              <button 
                onClick={handlePayments}
                className="w-full bg-emerald-600 hover:bg-emerald-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                💳 Procesar Pagos
              </button>
              <button 
                onClick={handleLibrarySystem}
                className="w-full bg-teal-600 hover:bg-teal-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                📚 Sistema Biblioteca
              </button>
              <button 
                onClick={handleAcademicReports}
                className="w-full bg-pink-600 hover:bg-pink-700 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                📈 Reportes Académicos
              </button>
            </div>
          </div>

          {/* Pruebas de Rendimiento */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <TrendingUp className="mr-2" size={24} />
              ⚡ Pruebas de Carga
            </h3>
            <div className="space-y-3">
              <button 
                onClick={generateHeavyDatabaseLoad}
                className="w-full bg-red-700 hover:bg-red-800 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                🔥 Consulta BD Pesada
              </button>
              <button 
                onClick={() => simulateUniversityOperation('Backup Sistema', '/api/umg/backup')}
                className="w-full bg-orange-700 hover:bg-orange-800 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                💾 Backup del Sistema
              </button>
              <button 
                onClick={() => simulateUniversityOperation('Sincronización', '/api/umg/sync')}
                className="w-full bg-violet-700 hover:bg-violet-800 px-4 py-3 rounded-lg transition-colors"
                disabled={isLoading}
              >
                🔄 Sincronizar Datos
              </button>
            </div>
          </div>
        </div>

        {/* Datos del Sistema */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Lista de Estudiantes */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Users className="mr-2" size={24} />
              👨‍🎓 Estudiantes UMG ({students.length})
            </h3>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {students.map(student => (
                <div key={student.id} className="bg-white/10 p-3 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{student.nombre}</div>
                      <div className="text-sm opacity-75">Carnet: {student.carnet}</div>
                      <div className="text-xs opacity-60">{student.carrera}</div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs ${student.activo ? 'bg-green-600' : 'bg-gray-600'}`}>
                        {student.activo ? 'Activo' : 'Inactivo'}
                      </span>
                      <div className="text-xs opacity-60 mt-1">Sem. {student.semestre}</div>
                    </div>
                  </div>
                </div>
              ))}
              {students.length === 0 && (
                <div className="text-center opacity-50 py-8">
                  No hay estudiantes cargados.<br/>
                  Ejecuta "Consultar Estudiantes" para cargar datos.
                </div>
              )}
            </div>
          </div>

          {/* Lista de Carreras */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/20">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <GraduationCap className="mr-2" size={24} />
              🎓 Carreras UMG Salamá
            </h3>
            <div className="space-y-2">
              {courses.map(course => (
                <div key={course.id} className="bg-white/10 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{course.nombre}</div>
                      <div className="text-sm opacity-75">{course.creditos} créditos</div>
                    </div>
                    <div className="text-right">
                      <span className="bg-blue-600 px-2 py-1 rounded-full text-sm">
                        {course.estudiantes} estudiantes
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer UMG */}
        <footer className="mt-8 bg-white/5 p-6 rounded-2xl backdrop-blur-lg border border-white/10 text-center">
          <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
            <div>
              <strong>🕒 Última actualización:</strong><br/>
              {metrics.ultimaActualizacion}
            </div>
            <div>
              <strong>📊 Total solicitudes:</strong><br/>
              {metrics.solicitudesTotal}
            </div>
            <div>
              <strong>⚡ Tiempo promedio:</strong><br/>
              {metrics.tiempoRespuesta}ms
            </div>
            <div>
              <strong>🚨 Errores:</strong><br/>
              {metrics.errores}
            </div>
          </div>
          <div className="text-xs opacity-75">
            🏫 <strong>Universidad Mariano Gálvez - Campus Salamá</strong><br/>
            🐧 Sistema optimizado para pruebas de carga con herramientas de Ubuntu<br/>
            📍 Salamá, Baja Verapaz, Guatemala
          </div>
        </footer>
      </div>
    </div>
  );
};

export default UMGSalamaTest;
"use client"

import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'

export default function ConfiguracionPage() {
  const [activeTab, setActiveTab] = useState('empresa')
  
  const [configEmpresa, setConfigEmpresa] = useState({
    nombre: 'AutoLavado Premium',
    ruc: '80123456-7',
    timbrado: 'T-12345678',
    direccion: 'Av. España 1234, Asunción, Paraguay',
    telefono: '021-123456',
    celular: '0981-123456',
    email: 'contacto@autolavadopremium.com.py',
    website: 'www.autolavadopremium.com.py'
  })

  const [configSistema, setConfigSistema] = useState({
    moneda: 'PYG',
    formatoFactura: 'A4',
    impresora: 'HP LaserJet Pro',
    backupAutomatico: true,
    horarioBackup: '02:00',
    diasRetencionBackup: 30,
    usuario: 'admin',
    cambiarPassword: false,
    nuevaPassword: '',
    confirmarPassword: ''
  })

  const [configFacturacion, setConfigFacturacion] = useState({
    iva: 10,
    mensajeFactura: 'Gracias por preferirnos',
    terminosCondiciones: 'Servicio no reembolsable. Garantía por defectos del servicio por 24 horas.',
    numeracionInicial: 1,
    prefijoFactura: 'FAC-',
    mostrarLogo: true,
    incluirQR: false
  })

  const handleSaveEmpresa = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Guardando configuración empresa:', configEmpresa)
    alert('Configuración de empresa guardada exitosamente')
  }

  const handleSaveSistema = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (configSistema.cambiarPassword) {
      if (!configSistema.nuevaPassword || configSistema.nuevaPassword.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres')
        return
      }
      if (configSistema.nuevaPassword !== configSistema.confirmarPassword) {
        alert('Las contraseñas no coinciden')
        return
      }
    }
    
    console.log('Guardando configuración sistema:', configSistema)
    alert('Configuración del sistema guardada exitosamente')
  }

  const handleSaveFacturacion = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Guardando configuración facturación:', configFacturacion)
    alert('Configuración de facturación guardada exitosamente')
  }

  const realizarBackup = () => {
    const fecha = new Date().toISOString().split('T')[0]
    alert(`Realizando backup manual: 1SOLUTION_${fecha}.db\n(Funcionalidad completa en versión C# WPF)`)
  }

  const restaurarBackup = () => {
    alert('Seleccione archivo de backup para restaurar\n(Funcionalidad completa en versión C# WPF)')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">⚙️ Configuración del Sistema</h1>
              <p className="text-gray-600 mt-1">Ajustes generales y personalización</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('empresa')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'empresa'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Empresa
              </button>
              <button
                onClick={() => setActiveTab('facturacion')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'facturacion'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Facturación
              </button>
              <button
                onClick={() => setActiveTab('sistema')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'sistema'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Sistema
              </button>
              <button
                onClick={() => setActiveTab('backup')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'backup'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Backup
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Configuración Empresa */}
            {activeTab === 'empresa' && (
              <form onSubmit={handleSaveEmpresa} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre de la Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      value={configEmpresa.nombre}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, nombre: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      RUC *
                    </label>
                    <input
                      type="text"
                      required
                      value={configEmpresa.ruc}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, ruc: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timbrado DGII *
                    </label>
                    <input
                      type="text"
                      required
                      value={configEmpresa.timbrado}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, timbrado: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="text"
                      value={configEmpresa.telefono}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, telefono: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Celular
                    </label>
                    <input
                      type="text"
                      value={configEmpresa.celular}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, celular: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={configEmpresa.email}
                      onChange={(e) => setConfigEmpresa({...configEmpresa, email: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección Completa *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={configEmpresa.direccion}
                    onChange={(e) => setConfigEmpresa({...configEmpresa, direccion: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={configEmpresa.website}
                    onChange={(e) => setConfigEmpresa({...configEmpresa, website: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Guardar Configuración
                  </button>
                </div>
              </form>
            )}

            {/* Configuración Sistema */}
            {activeTab === 'sistema' && (
              <form onSubmit={handleSaveSistema} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Usuario Administrador
                    </label>
                    <input
                      type="text"
                      value={configSistema.usuario}
                      onChange={(e) => setConfigSistema({...configSistema, usuario: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Impresora Predeterminada
                    </label>
                    <input
                      type="text"
                      value={configSistema.impresora}
                      onChange={(e) => setConfigSistema({...configSistema, impresora: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="cambiar-password"
                      checked={configSistema.cambiarPassword}
                      onChange={(e) => setConfigSistema({...configSistema, cambiarPassword: e.target.checked})}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="cambiar-password" className="ml-2 text-sm text-gray-700">
                      Cambiar contraseña
                    </label>
                  </div>

                  {configSistema.cambiarPassword && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nueva Contraseña
                        </label>
                        <input
                          type="password"
                          value={configSistema.nuevaPassword}
                          onChange={(e) => setConfigSistema({...configSistema, nuevaPassword: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Confirmar Contraseña
                        </label>
                        <input
                          type="password"
                          value={configSistema.confirmarPassword}
                          onChange={(e) => setConfigSistema({...configSistema, confirmarPassword: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Guardar Configuración
                  </button>
                </div>
              </form>
            )}

            {/* Backup */}
            {activeTab === 'backup' && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-yellow-800 mb-2">💾 Gestión de Backups</h3>
                  <p className="text-yellow-700 text-sm">
                    Los backups se guardan automáticamente cada noche en: C:\1SOLUTION\Backups\
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-md font-semibold text-gray-900">Backup Automático</h4>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="backup-auto"
                        checked={configSistema.backupAutomatico}
                        onChange={(e) => setConfigSistema({...configSistema, backupAutomatico: e.target.checked})}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="backup-auto" className="ml-2 text-sm text-gray-700">
                        Activar backup automático diario
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Horario del Backup
                      </label>
                      <input
                        type="time"
                        value={configSistema.horarioBackup}
                        onChange={(e) => setConfigSistema({...configSistema, horarioBackup: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Días de retención
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="365"
                        value={configSistema.diasRetencionBackup}
                        onChange={(e) => setConfigSistema({...configSistema, diasRetencionBackup: parseInt(e.target.value)})}
                        className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-600">días</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-md font-semibold text-gray-900">Acciones Manuales</h4>
                    
                    <div className="space-y-3">
                      <button
                        onClick={realizarBackup}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                      >
                        📁 Realizar Backup Ahora
                      </button>
                      
                      <button
                        onClick={restaurarBackup}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                      >
                        📂 Restaurar desde Backup
                      </button>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h5 className="text-sm font-medium text-gray-700 mb-2">Último Backup</h5>
                      <p className="text-sm text-gray-600">2024-01-15 02:00:00</p>
                      <p className="text-xs text-gray-500">1SOLUTION_2024-01-15.db (2.1 MB)</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Información del sistema */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ℹ️ Información del Sistema</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Versión:</p>
              <p className="font-semibold text-gray-900">1SOLUTION v1.0.0</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Base de Datos:</p>
              <p className="font-semibold text-gray-900">SQLite (Offline)</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Estado:</p>
              <p className="font-semibold text-green-600">🟢 Operativo</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
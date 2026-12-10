function Alert({ variant = 'success', children }) {
  const estilos = {
    success: 'border-green-300 bg-green-50 text-green-800',
    error: 'border-red-300 bg-red-50 text-red-800',
    warning: 'border-yellow-300 bg-yellow-50 text-yellow-800',
  }

  return (
    <div className={`rounded-md border px-4 py-3 text-sm ${estilos[variant] || estilos.success}`} role="alert">
      {children}
    </div>
  )
}

export default Alert

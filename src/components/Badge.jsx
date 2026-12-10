function Badge({ children, variant = 'default' }) {
  const cores = {
    default: 'bg-gray-200 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
  }

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${cores[variant] || cores.default}`}>
      {children}
    </span>
  )
}

export default Badge

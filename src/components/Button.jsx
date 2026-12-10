function Button({ children, variant = 'primary', onClick, type = 'button' }) {
  const cores = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-md px-4 py-2 text-sm font-medium transition ${cores[variant] || cores.primary}`}
    >
      {children}
    </button>
  )
}

export default Button

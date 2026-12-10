function Card({ titulo, texto, children }) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-gray-800">{titulo}</h2>
      {texto && <p className="text-sm leading-6 text-gray-600">{texto}</p>}
      {children}
    </section>
  )
}

export default Card

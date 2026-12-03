function Badge({ texto, cor = 'neutra', icone }) {
  return (
    <span className={`etiqueta etiqueta--${cor}${icone ? ' etiqueta--com-icone' : ''}`}>
      {icone && (
        <svg
          className="etiqueta__icone"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d={icone.path} />
        </svg>
      )}
      {texto}
    </span>
  )
}

export default Badge
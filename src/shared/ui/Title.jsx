// Заголовок секції з виділеним словом
export default function Title({ text, mark, light }) {
  return (
    <h2 className="title">
      {text} <span className={`mark ${light ? 'mark--light' : ''}`}>{mark}</span>
    </h2>
  )
}

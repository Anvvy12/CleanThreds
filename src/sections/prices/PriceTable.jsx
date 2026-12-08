import { LineIcon } from '@/shared/ui/icons'

export default function PriceTable({ icon, title, cols, rows }) {
  return (
    <div className="ptable">
      <h3 className="ptable__title">
        <span className="ptable__icon">
          <LineIcon name={icon} />
        </span>
        {title}
      </h3>
      <table>
        <thead>
          <tr>
            <th scope="col">{cols[0]}</th>
            <th scope="col">{cols[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, price, unit]) => (
            <tr key={label}>
              <td>{label}</td>
              <td className="ptable__price">
                <b>{price}</b> {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

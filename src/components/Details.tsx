import type { Item } from '../content'

type Props = { item: Item; startOpen?: boolean }

// One job or project. Click it to see the details.
export default function Details({ item, startOpen = false }: Props) {
  return (
    <details open={startOpen}>
      <summary className="row">
        <div>
          <span className="source">{item.source}</span>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
        </div>
        <span className="circle plus" />
      </summary>
      <div className="more">
        <ul>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="tools">
          {item.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        {item.link && (
          <a className="out" href={item.link.url}>
            {item.link.label}
          </a>
        )}
      </div>
    </details>
  )
}

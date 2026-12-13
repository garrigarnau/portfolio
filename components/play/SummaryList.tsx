import type { World } from '@/lib/career'

// An island's at-a-glance lines. Each opens with + to show its detail from the CV.
export default function SummaryList({ items }: { items: World['summary'] }) {
  return (
    <ul className="pexpand">
      {items.map((x) => (
        <li key={x.t}>
          <details>
            <summary><b>{x.t}</b><span>{x.d}</span></summary>
            <p>{x.more}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}

import type { Stat } from '@/lib/career'

// Big numbers for the worlds that matter most. Every number carries its own context line.
export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <dl className="pstats">
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd><b>{s.value}</b><span>{s.context}</span></dd>
        </div>
      ))}
    </dl>
  )
}

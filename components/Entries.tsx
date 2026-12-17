import type { Entry } from '../lib/posts'

export default function Entries({entries}: {entries:Entry[]}) {
  return <ul className="entries">{entries.map(({date,slug,title}) =>
    <li key={slug}>
      <time dateTime={date}>{date.replaceAll('-', '.')}</time>
      <a href={'/posts/'+slug+'/'}>{title}</a>
    </li>
  )}</ul>
}

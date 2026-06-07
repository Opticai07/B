import Link from 'next/link'

export default function Home() {
  return (
    <main style={{padding:40,fontFamily:'Inter, system-ui, sans-serif'}}>
      <h1 style={{color:'var(--deep-blue)'}}>Webforce — Cases</h1>
      <p>Interactive spiderweb cases showcase — <Link href="/cases">Open cases</Link></p>
    </main>
  )
}

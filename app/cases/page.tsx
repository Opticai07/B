"use client"

import SpiderWeb from '../../components/SpiderWeb'
import CaseModal from '../../components/CaseModal'
import cases from '../../data/cases.json'
import { useState } from 'react'

export default function CasesPage() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <div style={{minHeight:'100vh',background:'var(--soft-grey)',padding:20}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2 style={{color:'var(--deep-blue)'}}>Our Cases</h2>
      </header>
      <main style={{height:'80vh',marginTop:20}}>
        <SpiderWeb items={cases} onSelect={(id)=>setActive(id)} />
      </main>
      {active !== null && (
        <CaseModal item={cases.find(c=>c.id===active)!} onClose={()=>setActive(null)} />
      )}
    </div>
  )
}

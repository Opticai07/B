"use client"

import React, { useEffect, useRef } from 'react'
import styles from '../styles/SpiderWeb.module.css'

type CaseItem = {
  id: number
  title: string
  short: string
  color?: string
  image?: string
}

export default function SpiderWeb({ items, onSelect }:{items: CaseItem[], onSelect:(id:number)=>void}){
  const svgRef = useRef<SVGSVGElement | null>(null)
  const nodesRef = useRef<any[]>([])
  const rafRef = useRef<number | null>(null)

  useEffect(()=>{
    const w = svgRef.current?.clientWidth || 800
    const h = svgRef.current?.clientHeight || 600
    // place nodes in a ring with small random offset
    nodesRef.current = items.map((it,i)=>{
      const angle = (i / items.length) * Math.PI * 2
      const radius = Math.min(w,h) * 0.28 + (i%2?20:-20)
      return {
        id: it.id,
        title: it.title,
        x: w/2 + Math.cos(angle)*radius + (Math.random()-0.5)*30,
        y: h/2 + Math.sin(angle)*radius + (Math.random()-0.5)*30,
        tx: w/2 + Math.cos(angle)*radius,
        ty: h/2 + Math.sin(angle)*radius,
        vx: 0,
        vy: 0,
        color: it.color || 'var(--accent-blue)'
      }
    })

    let last = performance.now()
    function step(now:number){
      const dt = Math.min(32, now - last)/1000
      last = now
      // simple spring towards target
      for(const n of nodesRef.current){
        const k = 60 // spring
        const damp = 12
        const ax = (n.tx - n.x) * k - n.vx * damp
        const ay = (n.ty - n.y) * k - n.vy * damp
        n.vx += ax * dt
        n.vy += ay * dt
        n.x += n.vx * dt
        n.y += n.vy * dt
      }
      // update circles
      if(svgRef.current){
        nodesRef.current.forEach((n,i)=>{
          const el = svgRef.current!.querySelector('#node-'+n.id)
          if(el) el.setAttribute('cx', String(n.x))
          const ely = svgRef.current!.querySelector('#label-'+n.id)
          if(ely) ely.setAttribute('x', String(n.x))
          if(ely) ely.setAttribute('y', String(n.y + 28))
        })
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return ()=>{ if(rafRef.current) cancelAnimationFrame(rafRef.current) }
  },[items])

  useEffect(() => {
    // recalc target positions on resize
    const ro = new ResizeObserver(() => {
      const w = svgRef.current?.clientWidth || 1200;
      const h = svgRef.current?.clientHeight || 800;
      nodesRef.current.forEach((n,i) => {
        const angle = (i / items.length) * Math.PI * 2;
        const radius = Math.min(w,h)*0.28 + (i%2?20:-20);
        n.tx = w/2 + Math.cos(angle)*radius;
        n.ty = h/2 + Math.sin(angle)*radius;
      });
    });
    if (svgRef.current) ro.observe(svgRef.current);
    return () => ro.disconnect();
  }, [items]);

  function handleKey(e:React.KeyboardEvent, id:number){
    if(e.key === 'Enter' || e.key === ' ') onSelect(id)
  }

  return (
    <div className={styles.wrapper}>
      <svg ref={svgRef} className={styles.svg} aria-label="Cases web" viewBox={`0 0 1200 800`} preserveAspectRatio="xMidYMid meet">
        {/* center hub */}
        <circle cx={600} cy={400} r={46} fill="var(--deep-blue)" />
        <text x={600} y={408} textAnchor="middle" fontSize={14} fill="#fff" style={{pointerEvents:'none'}}>Webforce</text>

        {/* lines to nodes */}
        {nodesRef.current.map(n=> (
          <line key={n.id} x1={600} y1={400} x2={n.x} y2={n.y} stroke="rgba(0,0,0,0.06)" strokeWidth={1.5} />
        ))}

        {/* nodes */}
        {nodesRef.current.map(n=> (
          <g key={n.id} className={styles.nodeGroup}>
            <circle id={'node-'+n.id} cx={n.x} cy={n.y} r={26} fill={n.color} className={styles.node} tabIndex={0}
              onClick={()=>onSelect(n.id)} onKeyDown={(e)=>handleKey(e,n.id)} />
            <text id={'label-'+n.id} x={n.x} y={n.y+28} textAnchor="middle" className={styles.label}>{n.title}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

import React from 'react'
import styles from '../styles/SpiderWeb.module.css'

export default function CaseModal({ item, onClose }:{item:any,onClose:()=>void}){
  return (
    <div className={styles.modalBackdrop} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose} aria-label="Close">×</button>
        <div className={styles.modalContent}>
          <img src={item.image} alt="" className={styles.modalImage} />
          <div>
            <h3 style={{color:'var(--deep-blue)'}}>{item.title}</h3>
            <p>{item.description}</p>
            {item.link && <a href={item.link} className={styles.cta}>View case</a>}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client";
import { useState } from "react";
import { packingGroups } from "./packing";
import styles from "./Packing.module.css";

const total = packingGroups.reduce((sum,group)=>sum+group.items.length,0);
export function PackingChecklist(){
  const [checked,setChecked]=useState<string[]>([]);
  function toggle(name:string){
    setChecked(previous=>previous.includes(name)?previous.filter(item=>item!==name):[...previous,name]);
  }
  return <section className={styles.checklist} aria-labelledby="checklist-title">
    <div className={styles.progressPanel}>
      <div><p className={styles.eyebrow}>YOUR CHECKLIST</p><h2 id="checklist-title">Pack the essentials.</h2><p role="status" aria-live="polite">{checked.length} of {total} items checked</p></div>
      <div className={styles.controls}><button type="button" onClick={()=>setChecked([])} disabled={!checked.length}>Reset checklist</button><button type="button" onClick={()=>window.print()}>Print checklist</button></div>
      <progress value={checked.length} max={total} aria-label="Checklist progress"/>
      <p className={styles.note}>Your ticks stay on this page while it is open. Print a copy if you want to keep them. Checking every item does not establish that a trek is safe or that you are ready.</p>
    </div>
    <div className={styles.groupGrid}>{packingGroups.map(group=><fieldset className={styles.group} key={group.title}>
      <legend>{group.title}</legend>
      {group.items.map(item=><label key={item.name} className={styles.item}>
        <input type="checkbox" checked={checked.includes(item.name)} onChange={()=>toggle(item.name)}/>
        <span><strong>{item.name}</strong><small>{item.detail}</small></span>
      </label>)}
    </fieldset>)}</div>
  </section>
}

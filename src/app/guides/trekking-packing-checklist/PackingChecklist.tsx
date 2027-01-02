"use client";
import { useEffect, useState } from "react";
import { packingGroups } from "./packing";
import styles from "./Packing.module.css";

const total = packingGroups.reduce((sum,group)=>sum+group.items.length,0);
export function PackingChecklist(){
  const [checked,setChecked]=useState<string[]>([]);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  function toggle(name:string){
    setChecked(previous=>previous.includes(name)?previous.filter(item=>item!==name):[...previous,name]);
  }
  function download(){
    // An ordinary local text file can be opened offline, without syncing or an account.
    const lines=["AweEscapes | Nepal trekking packing checklist","",
      `${checked.length} of ${total} items checked`,
      "General preparation only. Confirm your route-specific equipment, permits, insurance and safety plan with a qualified provider.",
      ""];
    for(const group of packingGroups){
      lines.push(group.title.toUpperCase());
      for(const item of group.items) lines.push(`[${checked.includes(item.name)?"x":" "}] ${item.name}`,`    ${item.detail}`);
      lines.push("");
    }
    lines.push("Check current advice before travel: https://ntb.gov.np/plan-your-trip/before-you-come/tims-card",
      "Altitude guidance: https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes",
      "Source: https://aweescapes.com/guides/trekking-packing-checklist","");
    const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");
    a.href=url; a.download="aweescapes-nepal-packing-checklist.txt";
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  return <section className={styles.checklist} aria-labelledby="checklist-title">
    <div className={styles.progressPanel}>
      <div><p className={styles.eyebrow}>YOUR CHECKLIST</p><h2 id="checklist-title">Pack the essentials.</h2><p role="status" aria-live="polite">{checked.length} of {total} items checked</p></div>
      <div className={styles.controls}><button type="button" onClick={()=>setChecked([])} disabled={!ready||!checked.length}>Reset checklist</button><button type="button" onClick={()=>window.print()} disabled={!ready}>Print checklist</button><button type="button" onClick={download} disabled={!ready}>Download checklist (.txt)</button></div>
      <progress value={checked.length} max={total} aria-label="Checklist progress"/>
      <p className={styles.note}>Your ticks stay on this page while it is open. Print or download a text copy with your tick marks to keep it offline. The checklist is not sent to AweEscapes or saved by the site. Checking every item does not establish that a trek is safe or that you are ready.</p>
      {!ready&&<p className={styles.fallback}>Interactive checks and downloads need JavaScript. You can still read the full checklist below and print a blank copy using your browser's print menu.</p>}
    </div>
    <div className={styles.groupGrid}>{packingGroups.map(group=><fieldset className={styles.group} key={group.title}>
      <legend>{group.title}</legend>
      <p className={styles.groupProgress}>{group.items.filter(item=>checked.includes(item.name)).length} of {group.items.length} checked</p>
      {group.items.map(item=><label key={item.name} className={styles.item}>
        <input type="checkbox" disabled={!ready} checked={checked.includes(item.name)} onChange={()=>toggle(item.name)}/>
        <span><strong>{item.name}</strong><small>{item.detail}</small></span>
      </label>)}
    </fieldset>)}</div>
  </section>
}

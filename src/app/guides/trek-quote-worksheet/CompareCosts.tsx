"use client";

import { useEffect, useState } from "react";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "./Worksheet.module.css";

const fields = [
  ["base", "Quoted amount per person", "The operator's full quoted amount in this currency."],
  ["access", "Extra transport and accommodation", "Flights or road transfers, extra nights and room supplements not included."],
  ["trail", "Extra trail costs and permits", "Permits, guide or porter fees, meals and water not included."],
  ["equipment", "Equipment and insurance", "Rental, insurance and other personal costs not included."],
  ["other", "Other known extras and buffer", "Taxes, charges, tips and the amount you choose to set aside for changes."],
] as const;
type Field = typeof fields[number][0];
type Amounts = Record<Field,string>;
const empty = (): Amounts => ({base:"",access:"",trail:"",equipment:"",other:""});
const currencies = ["USD","EUR","GBP","NPR","INR","AUD","CAD"] as const;
type Currency = typeof currencies[number];

function parse(value:string): number | null {
  const v = value.trim();
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(v)) return null;
  const [whole,fraction=""] = v.split(".");
  return Number(whole)*100+Number(fraction.padEnd(2,"0"));
}
function summarize(amounts:Amounts) {
  const parsed=fields.map(([key])=>parse(amounts[key]));
  const invalid=fields.filter(([key],i)=>amounts[key].trim()!=="" && parsed[i]===null).length;
  const unknown=parsed.filter(v=>v===null).length;
  return {base:parsed[0],subtotal:parsed.reduce<number>((total,v)=>total+(v??0),0),invalid,unknown,complete:unknown===0};
}

export function CompareCosts(){
  const [ready,setReady]=useState(false);
  const [currency,setCurrency]=useState<Currency>("USD");
  const [quotes,setQuotes]=useState<[Amounts,Amounts]>([empty(),empty()]);
  useEffect(()=>setReady(true),[]);
  const format=(n:number)=>new Intl.NumberFormat("en",{style:"currency",currency,currencyDisplay:"code"}).format(n/100);
  const results=quotes.map(summarize);
  function changeCurrency(value:Currency){setCurrency(value);setQuotes([empty(),empty()]);}
  function update(index:number,key:Field,value:string){
    setQuotes(previous=>previous.map((quote,i)=>i===index?{...quote,[key]:value}:quote) as [Amounts,Amounts]);
  }
  const difference=results[0].complete&&results[1].complete?results[0].subtotal-results[1].subtotal:null;
  return <div className={styles.costPanel}>
    <div className={styles.costHeading}><div><label htmlFor="cost-currency">Shared quote currency</label><select id="cost-currency" value={currency} disabled={!ready} onChange={e=>changeCurrency(e.target.value as Currency)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></div><button className={shared.secondary} type="button" disabled={!ready} onClick={()=>setQuotes([empty(),empty()])}>Clear both quotes</button></div>
    <p className={styles.note}>Changing currency clears the values. No exchange-rate conversion. Enter amounts per person, not deposits or totals for the whole group. Enter 0 only if the cost is confirmed included or not applicable; leave unknown amounts blank.</p>
    {!ready&&<p className={styles.notice}>The cost comparison needs JavaScript for calculations. The printable worksheet above still works.</p>}
    <div className={styles.costGrid}>
      {quotes.map((quote,index)=>{const letter=index===0?"A":"B";const result=results[index];return <fieldset key={letter} className={styles.costQuote} disabled={!ready}><legend>Quote {letter}</legend>{fields.map(([key,label,hint])=>{
        const id="quote-"+letter.toLowerCase()+"-"+key;
        const invalid=quote[key].trim()!==""&&parse(quote[key])===null;
        return <div className={styles.costField} key={key}><label htmlFor={id}>{label}</label><p id={id+"-hint"}>{hint}</p><input id={id} autoComplete="off" inputMode="decimal" type="text" maxLength={10} value={quote[key]} placeholder="Unknown" aria-invalid={invalid||undefined} aria-describedby={id+"-hint"+(invalid?" "+id+"-error":"")} onChange={e=>update(index,key,e.target.value)}/>{invalid&&<p id={id+"-error"} className={styles.costError}>Enter a non-negative amount with up to two decimal places, without commas.</p>}</div>;
      })}<div className={styles.costSubtotal} aria-live="polite" data-quote-result={letter}><p>Known subtotal per person</p><strong>{result.base===null?"Enter quoted amount":format(result.subtotal)}</strong><p>{result.invalid>0?"Correct invalid amounts; no comparison yet.":result.complete?"All five amounts entered. Check the written terms.":`${result.unknown} amount${result.unknown===1?"":"s"} not entered; subtotal is incomplete.`}</p></div></fieldset>})}
    </div>
    <div className={styles.costComparison} role="status" aria-live="polite">{difference===null?"Enter all five valid amounts for both quotes to compare their entered subtotals.":difference===0?"Both entered subtotals are equal. Compare actual inclusions, safety and operator support.":`Quote ${difference<0?"A":"B"} has a lower entered subtotal by ${format(Math.abs(difference))} per person. Compare inclusions, safety and operator support before deciding.`}</div>
    <p className={styles.note}>This arithmetic is based only on your entries, not verified prices, exchange rates, a booking offer or a recommendation. Nothing is saved or sent; refresh clears entries.</p>
  </div>;
}

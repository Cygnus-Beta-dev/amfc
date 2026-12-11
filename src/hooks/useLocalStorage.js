"use client";
import { useEffect,useState } from "react";
export function useLocalStorage(key,initialValue){const [value,setValue]=useState(initialValue);const [ready,setReady]=useState(false);useEffect(()=>{try{const stored=window.localStorage.getItem(key);if(stored!==null)setValue(JSON.parse(stored));}catch{}setReady(true);},[key]);useEffect(()=>{if(ready){try{window.localStorage.setItem(key,JSON.stringify(value));}catch{}}},[key,value,ready]);return [value,setValue];}

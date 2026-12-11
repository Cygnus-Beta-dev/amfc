"use client";
import { useLocalStorage } from "./useLocalStorage";
export function useDemoState(key,initialValue){return useLocalStorage(`fieldsuite-demo-${key}`,initialValue);}

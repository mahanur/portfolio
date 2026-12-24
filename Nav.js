"use client";
import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { nav } from "../data/content";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(window.matchMedia("(prefers-color-scheme: dark)").matches); }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="font-serif text-xl">Mahanur Alam</a>
        <div className="order-2 flex gap-4 xl:order-3">
          <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode">{dark ? <Sun size={20}/> : <Moon size={20}/>}</button>
          <button className="xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
        </div>
        <ul className={`${open ? "flex" : "hidden"} order-3 w-full flex-col gap-3 pt-4 text-sm xl:order-2 xl:flex xl:w-auto xl:flex-row xl:pt-0`}>
          {nav.map(([id, label]) => <li key={id}><a className="text-muted hover:text-blue" href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}

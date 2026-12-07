import { useEffect, useRef, useState } from "react";
import { Collection } from "./components/Collection";
import { DialectDialog } from "./components/DialectDialog";
import { Footer } from "./components/Footer";
import { Glossary } from "./components/Glossary";
import { Header } from "./components/Header";
import { JoinForm, type JoinHandle } from "./components/JoinForm";
// import { Method } from "./components/Method";
import { Studio } from "./components/Studio";
import { Village } from "./components/Village";
import { DIALECTS } from "./data/dialects";
import { LangProvider } from "./lib/i18n";

function Page() {
  const [cur, setCur] = useState(DIALECTS.find((d) => d.id === "yue")!);
  const [openId, setOpenId] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const join = useRef<JoinHandle>(null);

  const open = (id: string) => {
    if (!DIALECTS.some((d) => d.id === id)) return;
    setOpenId(id);
    setSeen((s) => s.filter((x) => x !== id).concat(id));
    try {
      history.replaceState(null, "", `#d-${id}`);
    } catch {
      /* sandbox */
    }
  };
  const close = () => {
    setOpenId(null);
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {
      /* sandbox */
    }
  };

  // глубокие ссылки вида #d-yue открывают карточку
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#d-([a-z]+)$/);
      if (m) open(m[1]);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Studio cur={cur} setCur={setCur} onOpen={open} />
        <Collection seen={seen} onOpen={open} />
        <DialectDialog
          id={openId}
          onClose={close}
          onOpen={open}
          onDraw={(id) => {
            setCur(DIALECTS.find((d) => d.id === id)!);
            document.getElementById("studio")?.scrollIntoView();
          }}
          onAdd={(id) => join.current?.prefill(id)}
        />
        <Village onOpen={open} />
        <Glossary />
        <JoinForm ref={join} />
        {/* <Method /> */}
      </main>
      <Footer onOpen={open} />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

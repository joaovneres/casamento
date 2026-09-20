"use client";
import { useEffect } from "react";

// Posição de parada de uma âncora: logo abaixo da nav fixa (o scroll-mt da
// Secao) e, quando a seção cabe na tela, centralizada no espaço que sobra.
function alvoDaRolagem(alvo: HTMLElement) {
  const margem = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0;
  const caixa = alvo.getBoundingClientRect();
  const espaco = window.innerHeight - margem;
  let y = window.scrollY + caixa.top - margem;
  if (caixa.height < espaco) y -= (espaco - caixa.height) / 2;
  return Math.max(0, Math.round(y));
}

function elementoDoHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  return id ? document.getElementById(id) : null;
}

// Link direto com hash (ex.: /#rsvp, o link da mensagem de convite).
// O navegador salta para a âncora assim que o HTML chega, mas a home ainda
// cresce depois disso: a lista de presentes troca o "Carregando..." pelo
// carrossel e as fontes entram com swap — a seção acabava fora de lugar.
// Aqui refazemos a rolagem enquanto a página muda de altura, e paramos assim
// que a pessoa rola por conta própria (ou depois de 2s, o que vier primeiro).
// Os cliques em âncoras da própria página passam pela mesma conta, para o
// destino ficar sempre no mesmo enquadramento.
export function AncoraHash() {
  useEffect(() => {
    const alvo = elementoDoHash(window.location.hash);
    if (!alvo) return;

    let ativo = true;
    const parar = () => {
      ativo = false;
    };

    const eventos = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    eventos.forEach((e) => window.addEventListener(e, parar, { passive: true }));

    const ajustar = () => {
      if (ativo) window.scrollTo({ top: alvoDaRolagem(alvo), behavior: "instant" });
    };
    ajustar();

    // o body muda de altura quando o conteúdo cliente termina de montar
    const observador = new ResizeObserver(ajustar);
    observador.observe(document.body);
    window.addEventListener("load", ajustar);
    document.fonts?.ready.then(ajustar);

    const fim = setTimeout(parar, 2000);

    return () => {
      parar();
      clearTimeout(fim);
      observador.disconnect();
      window.removeEventListener("load", ajustar);
      eventos.forEach((e) => window.removeEventListener(e, parar));
    };
  }, []);

  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!href || !href.includes("#")) return;
      const url = new URL(href, window.location.href);
      if (url.pathname !== window.location.pathname) return;
      const alvo = elementoDoHash(url.hash);
      if (!alvo) return;
      e.preventDefault();
      window.scrollTo({ top: alvoDaRolagem(alvo), behavior: "smooth" });
      history.pushState(null, "", url.hash);
    }
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);

  return null;
}

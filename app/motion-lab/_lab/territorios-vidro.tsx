"use client";

import { Territorios } from "@/components/ds";
import { Experience } from "./Frame";

/* O componente vive no Design System (components/ds/blocks/Territorios.tsx). */
export function T6() {
  return (
    <Experience
      code="T6"
      title="Territórios em vidro → palestrantes"
      description="Os 5 territórios do material oficial em cards de vidro lado a lado: o card em hover ou selecionado se expande com número, título, dois parágrafos e a linha verde-água. Ao selecionar, entram os palestrantes em vidro, com recorte saindo do card, P&B que ganha cor no hover, nome vazado ao fundo e plaquinha com nome e cargo."
      tags={["Territórios", "Palestrantes", "Vidro"]}
      cost="Médio"
      replay={false}
      lazy={false}
      stageClassName="!bg-ss-navy"
    >
      {() => <Territorios />}
    </Experience>
  );
}

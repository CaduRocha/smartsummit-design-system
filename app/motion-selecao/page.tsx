import { Group } from "../motion-lab/_lab/Frame";
import { LabShell, type LabIndex } from "../motion-lab/_lab/LabShell";
import { H1, H2, H4 } from "../motion-lab/_lab/heroes";
import { H5 } from "../motion-lab/_lab/hero10";
import { H6 } from "../motion-lab/_lab/h6";
import { P2, P4 } from "../motion-lab/_lab/destaques";
import { T1, T4 } from "../motion-lab/_lab/territories";
import { T6 } from "../motion-lab/_lab/territorios-vidro";
import { X1, X2, X3 } from "../motion-lab/_lab/extras";

// Seleção de 04/12/2026 (12 experiências + H6 adicionado depois). Fonte: lista copiada do Motion Lab.
const selecao: LabIndex = [
  { group: "Hero", id: "g-hero", codes: ["H5", "H1", "H2", "H6", "H4"] },
  { group: "Palestrantes em destaque", id: "g-destaques", codes: ["P2", "P4"] },
  { group: "Território → palestrantes", id: "g-territorios", codes: ["T6", "T1", "T4"] },
  { group: "Extras", id: "g-extras", codes: ["X1", "X2", "X3"] },
];

export default function MotionSelecaoPage() {
  return (
    <LabShell
      index={selecao}
      label="Motion Lab · Seleção"
      storageKey="ss-motion-selecao-picks"
      eyebrow="Motion Lab · Seleção · Smart Summit 2027"
      title="As {n} experiências **escolhidas.**"
      lead="Somente as experiências selecionadas para o site. Use para validar com o time antes da implementação definitiva; “Escolher” segue disponível para a decisão final."
    >
      <Group id="g-hero" title="Hero" intro="Aberturas aprovadas para a Home.">
        <H5 />
        <H1 />
        <H2 />
        <H6 />
        <H4 />
      </Group>
      <Group id="g-destaques" title="Palestrantes em destaque" intro="Recortes com o palestrante sobressaindo do fundo.">
        <P2 />
        <P4 />
      </Group>
      <Group id="g-territorios" title="Território → palestrantes" intro="Territórios oficiais e a abertura dos palestrantes de cada um.">
        <T6 />
        <T1 />
        <T4 />
      </Group>
      <Group id="g-extras" title="Extras" intro="Contagem regressiva, faixa de rolagem e transição de página.">
        <X1 />
        <X2 />
        <X3 />
      </Group>
    </LabShell>
  );
}

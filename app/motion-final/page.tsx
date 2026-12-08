import { Group } from "../motion-lab/_lab/Frame";
import { LabShell, type LabIndex } from "../motion-lab/_lab/LabShell";
import { H1, H2, H4 } from "../motion-lab/_lab/heroes";
import { H5 } from "../motion-lab/_lab/hero10";
import { H6 } from "../motion-lab/_lab/h6";
import { P2 } from "../motion-lab/_lab/destaques";
import { T6 } from "../motion-lab/_lab/territorios-vidro";
import { X1, X2, X3 } from "../motion-lab/_lab/extras";

// Seleção final de 04/12/2026 (10 experiências). Fonte: lista copiada pelo Cadu.
const selecao: LabIndex = [
  { group: "Hero", id: "g-hero", codes: ["H5", "H1", "H2", "H6", "H4"] },
  { group: "Palestrantes em destaque", id: "g-destaques", codes: ["P2"] },
  { group: "Território → palestrantes", id: "g-territorios", codes: ["T6"] },
  { group: "Extras", id: "g-extras", codes: ["X1", "X2", "X3"] },
];

export default function MotionFinalPage() {
  return (
    <LabShell
      index={selecao}
      label="Motion Lab · Seleção final"
      storageKey="ss-motion-final-picks"
      eyebrow="Motion Lab · Seleção final · Smart Summit 2027"
      title="As {n} experiências da **seleção final.**"
      lead="Somente o que vai para o site: cinco aberturas, o palco de palestrantes, os territórios em vidro e três peças de apoio. Base para a implementação definitiva."
    >
      <Group id="g-hero" title="Hero" intro="A sequência dos 10 anos, duas entradas e duas aberturas guiadas pela rolagem.">
        <H5 />
        <H1 />
        <H2 />
        <H6 />
        <H4 />
      </Group>
      <Group id="g-destaques" title="Palestrantes em destaque" intro="Palco com o nome atrás do palestrante recortado.">
        <P2 />
      </Group>
      <Group id="g-territorios" title="Território → palestrantes" intro="Os cinco territórios oficiais e os palestrantes de cada um.">
        <T6 />
      </Group>
      <Group id="g-extras" title="Extras" intro="Contagem regressiva, faixa de rolagem e transição de página.">
        <X1 />
        <X2 />
        <X3 />
      </Group>
    </LabShell>
  );
}

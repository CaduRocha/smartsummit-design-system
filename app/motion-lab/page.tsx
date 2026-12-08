import { Group } from "./_lab/Frame";
import { LabShell } from "./_lab/LabShell";
import { H1, H2, H3, H4 } from "./_lab/heroes";
import { T1, T2, T3, T4, T5 } from "./_lab/territories";
import { S1, S2, S3, S4, S5 } from "./_lab/speakers";
import { B1, B2, B3 } from "./_lab/buttons";
import { X1, X2, X3 } from "./_lab/extras";
import { P1, P2, P3, P4 } from "./_lab/destaques";
import { H5 } from "./_lab/hero10";
import { H6 } from "./_lab/h6";
import { T6 } from "./_lab/territorios-vidro";

export default function MotionLabPage() {
  return (
    <LabShell>
      <Group id="g-hero" title="Hero" intro="Seis aberturas: a sequência dos 10 anos, duas de entrada e três guiadas pela rolagem.">
        <H5 />
        <H1 />
        <H2 />
        <H6 />
        <H3 />
        <H4 />
      </Group>
      <Group id="g-destaques" title="Palestrantes em destaque" intro="Fotos de referência recortadas, com o palestrante sobressaindo do fundo. Quatro formas de dar presença aos nomes principais.">
        <P1 />
        <P2 />
        <P3 />
        <P4 />
      </Group>
      <Group id="g-territorios" title="Território → palestrantes" intro="Escolher um território abre os palestrantes dele. Seis formas, da versão em vidro com os territórios oficiais às mais experimentais.">
        <T6 />
        <T1 />
        <T2 />
        <T3 />
        <T4 />
        <T5 />
      </Group>
      <Group id="g-speakers" title="Speaker cards" intro="Cards individuais de palestrante. Fotos são silhuetas até chegarem as fotos oficiais.">
        <S1 />
        <S2 />
        <S3 />
        <S4 />
        <S5 />
      </Group>
      <Group id="g-botoes" title="Botões" intro="Comportamentos de hover, foco e estado. Todos funcionam por teclado.">
        <B1 />
        <B2 />
        <B3 />
      </Group>
      <Group id="g-extras" title="Extras" intro="Peças de apoio para vendas e navegação.">
        <X1 />
        <X2 />
        <X3 />
      </Group>
    </LabShell>
  );
}

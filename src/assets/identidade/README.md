# Identidade visual — Geovana & João

Materiais de design (fonte). Os **originais RGB** ficam aqui; as versões tratadas
que o site consome (fundo transparente, recortadas) são geradas em `public/`.

| Arquivo (fonte) | Vira em `public/` | Uso no site |
|---|---|---|
| `Logo.png` | `logo.png` (transparente) + `logo-branco.png` (off-white) | Emblema do Hero, marca na Nav, logo no Footer |
| `4.png` | `ramo-3.png` | Glicínia — canto do Hero |
| `5.png` | `ramo-2.png` | Glicínia — canto do Hero |
| `6.png` | `ramo-1.png` | Glicínia (reserva) |
| `7.png` | `ramo-4.png` | Fio de glicínia — cantos inferiores do Hero |
| `Cores.png`, `Paletas.png` | — | Referência de paleta (Paleta 1 = a usada) |
| `Logo-original.png` | — | Backup do logo com fundo branco |

Tratamento das imagens (remoção de fundo branco por distância ao branco, com
feather nas bordas, e recorte da moldura): feito com Pillow/numpy. A paleta
aplicada vive em `src/app/globals.css` (`@theme`):
Lavanda `#C8A2C8` · Verde Sálvia `#A8B99F` · Champanhe `#F7E7CE` · Off-white `#FAF6F0`.

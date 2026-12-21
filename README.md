# 🇦🇹 TIMBULHÃO

Jogo web em pixel art inspirado em *Krillion / Ninerillion* dedicado à história do **Clube Náutico Capibaribe**.

> **▼ respostas mais raras afundam mais ▼**

🔗 **Jogue agora:** https://timbulhao.vercel.app

## Como funciona
- **7 perguntas por rodada** sobre jogadores que vestiram a camisa alvirrubra (do início do século XX e do Hexa nos anos 60 até o elenco atual).
- **Raridade importa:** citar o ídolo mais óbvio pontua pouco (`100m`), enquanto lembrar daquele jogador histórico ou *cult* dos Aflitos faz o **Timbu** mergulhar até **1.000 metros**!
- **Desafio Diário** (as mesmas 7 perguntas do dia para toda a torcida comparar resultados) + **Modo Livre**.
- **Áudio Retrô 8-bit / 16-bit (Web Audio API):** splash de água, bolhas subaquáticas, tique de cronômetro e fanfarras que escalam com a profundidade do mergulho.

## Fonte de dados dos jogadores (`700+` atletas verificados)
A base de atletas combina:
1. **Extração automatizada via APIs públicas oficiais** (`npm run sync:players` em `scripts/sync-nautico-players.mjs`):
   - **Wikipedia PT (MediaWiki API):** `Categoria:Futebolistas do Clube Náutico Capibaribe`
   - **Wikipedia EN (MediaWiki API):** `Category:Clube Náutico Capibaribe players`
   - **Wikidata API (`wbgetentities`):** Entidades vinculadas ao **Clube Náutico Capibaribe (`Q73971`)**, extraindo posições (`P413`), país (`P27`), anos de passagem (`P54`) e índice de notoriedade (`sitelinks`).
2. **Curadoria histórica complementar** (`src/data/players.ts`): fichas técnicas de finais estaduais, artilheiros com mais de 100 gols, campeões do Hexa (1963–1968), campeões da Série C 2019 e atletas recentes do ciclo 2024–2026.

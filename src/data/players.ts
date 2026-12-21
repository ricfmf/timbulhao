import { GENERATED_WIKI_PLAYERS } from './generatedWikiPlayers';

export type Position = 'GOL' | 'ZAG' | 'LAT' | 'VOL' | 'MEI' | 'ATA';

export type Decade =
  | 'pre60'
  | '1960s'
  | '1970s'
  | '1980s'
  | '1990s'
  | '2000s'
  | '2010s'
  | '2020s';

export type PlayerTag =
  | 'artilheiro_100'         // Mais de 100 gols oficiais pelo Náutico
  | 'hexa_60'                // Participou do Hexacampeonato Pernambucano (1963-1968)
  | 'campeao_pe_70_80_90'    // Campeão Pernambucano em 1974, 1984, 1985 ou 1989
  | 'campeao_pe_2000s'       // Campeão Pernambucano em 2001, 2002 ou 2004
  | 'acesso_2006'            // Campanha do acesso à Série A em 2006
  | 'serie_a_2007_2009'      // Disputou a Série A pelo Náutico entre 2007 e 2009
  | 'acesso_2011'            // Campanha do acesso à Série B -> A em 2011
  | 'serie_a_2012_2013'      // Disputou a Série A pelo Náutico em 2012 ou 2013
  | 'campeao_pe_2018'        // Campeão Pernambucano de 2018 (fim do jejum)
  | 'campeao_serie_c_2019'   // Campeão Brasileiro da Série C de 2019
  | 'bicampeao_2021_2022'    // Campeão Pernambucano em 2021 e/ou 2022
  | 'elenco_2024_2026'       // Atuou pelo Náutico no ciclo recente (2024-2026)
  | 'base_timbu'             // Revelado ou formado na base alvirrubra
  | 'estrangeiro'            // Jogador nascido fora do Brasil
  | 'capitao_historico';     // Usou a braçadeira em campanhas marcantes

export interface NauticoPlayer {
  id: string;
  name: string;
  fullName?: string;
  aliases: string[];
  positions: Position[];
  decades: Decade[];
  yearsLabel: string;
  tags: PlayerTag[];
  /**
   * Índice de lembrança/fama na torcida (1 = super obscuro/raiz, 100 = na ponta da língua).
   * Usado para ordenar a raridade dentro do universo de respostas válidas de cada pergunta.
   */
  popularity: number;
  note: string;
}

const CURATED_NAUTICO_PLAYERS: NauticoPlayer[] = [
  // ============================================================================
  // PIONEIROS & ARTILHEIROS HISTÓRICOS (ANOS 30-50)
  // ============================================================================
  {
    id: 'fernando-carvalheira',
    name: 'Fernando Carvalheira',
    aliases: ['Carvalheira'],
    positions: ['ATA', 'MEI'],
    decades: ['pre60'],
    yearsLabel: '1931–1942',
    tags: ['artilheiro_100', 'capitao_historico'],
    popularity: 44,
    note: 'Primeiro grande ídolo alvirrubro, autor de 185 gols pelo Náutico.'
  },
  {
    id: 'ivson',
    name: 'Ivson',
    aliases: ['Ívson'],
    positions: ['ATA'],
    decades: ['pre60'],
    yearsLabel: '1952–1956',
    tags: ['artilheiro_100'],
    popularity: 16,
    note: 'Artilheiro letal dos anos 50 com 118 gols pelo Timbu.'
  },
  {
    id: 'ivanildo',
    name: 'Ivanildo',
    aliases: [],
    positions: ['ATA'],
    decades: ['pre60'],
    yearsLabel: '1947–1956',
    tags: ['artilheiro_100'],
    popularity: 8,
    note: 'Integrante do seleto grupo com mais de 100 gols pelo clube (113 gols).'
  },

  // ============================================================================
  // ERA DE OURO — HEXACAMPEONATO (1963-1968) & VICE TAÇA BRASIL 1967
  // ============================================================================
  {
    id: 'bita',
    name: 'Bita',
    fullName: 'Sílvio Tasso Lasalvia',
    aliases: ['Silvio Tasso', 'Homem do Rifle'],
    positions: ['ATA'],
    decades: ['1960s'],
    yearsLabel: '1962–1968',
    tags: ['artilheiro_100', 'hexa_60'],
    popularity: 94,
    note: 'Maior artilheiro da história do Náutico (223 gols) e símbolo do Hexa.'
  },
  {
    id: 'nado',
    name: 'Nado',
    fullName: 'José Rinaldo Tasso Lasalvia',
    aliases: ['Pequeno Polegar'],
    positions: ['ATA'],
    decades: ['1960s'],
    yearsLabel: '1960–1967',
    tags: ['hexa_60'],
    popularity: 72,
    note: 'Ponta-direita genial do Hexa, irmão de Bita e convocado para a Seleção.'
  },
  {
    id: 'ivan-brondi',
    name: 'Ivan Brondi',
    aliases: ['Ivan'],
    positions: ['MEI'],
    decades: ['1960s'],
    yearsLabel: '1962–1969',
    tags: ['hexa_60', 'capitao_historico'],
    popularity: 70,
    note: 'Maestro e eterno capitão do Hexacampeonato Pernambucano (1963–1968).'
  },
  {
    id: 'gena',
    name: 'Gena',
    aliases: [],
    positions: ['LAT'],
    decades: ['1960s'],
    yearsLabel: '1962–1970',
    tags: ['hexa_60'],
    popularity: 48,
    note: 'Lateral-direito histórico do Hexa, vencedor do prêmio Belfort Duarte.'
  },
  {
    id: 'lala',
    name: 'Lalá',
    fullName: 'Geraldo José dos Santos',
    aliases: ['Lala'],
    positions: ['ATA'],
    decades: ['1960s'],
    yearsLabel: '1963–1968',
    tags: ['hexa_60'],
    popularity: 45,
    note: 'Ponta-esquerda técnico e raçudo presente nas seis conquistas do Hexa.'
  },
  {
    id: 'nino',
    name: 'Nino',
    aliases: [],
    positions: ['ATA', 'MEI'],
    decades: ['1960s'],
    yearsLabel: '1962–1970',
    tags: ['artilheiro_100', 'hexa_60'],
    popularity: 33,
    note: 'Atacante histórico do Hexa com 108 gols marcados pelo Timbu.'
  },
  {
    id: 'salomao',
    name: 'Salomão',
    aliases: ['Salomao'],
    positions: ['VOL'],
    decades: ['1960s'],
    yearsLabel: '1963–1968',
    tags: ['hexa_60'],
    popularity: 34,
    note: 'Volante pilar de sustentação do meio-campo no esquadrão do Hexa.'
  },
  {
    id: 'lula-monstrinho',
    name: 'Lula',
    aliases: ['Lula Monstrinho', 'Goleiro Lula'],
    positions: ['GOL'],
    decades: ['1960s'],
    yearsLabel: '1965–1968',
    tags: ['hexa_60'],
    popularity: 20,
    note: 'Goleiro brilhante da segunda metade do Hexa e da Taça Brasil de 1967.'
  },
  {
    id: 'waldemar',
    name: 'Waldemar',
    aliases: ['Goleiro Waldemar'],
    positions: ['GOL'],
    decades: ['1960s'],
    yearsLabel: '1963–1965',
    tags: ['hexa_60'],
    popularity: 7,
    note: 'Goleiro titular no início da caminhada do Hexacampeonato.'
  },
  {
    id: 'mauro-calixto',
    name: 'Mauro',
    aliases: ['Zagueiro Mauro'],
    positions: ['ZAG'],
    decades: ['1960s'],
    yearsLabel: '1963–1968',
    tags: ['hexa_60'],
    popularity: 10,
    note: 'Zagueiro clássico da escalação dos sonhos do Hexa.'
  },
  {
    id: 'clovis',
    name: 'Clóvis',
    aliases: ['Clovis'],
    positions: ['LAT'],
    decades: ['1960s'],
    yearsLabel: '1964–1968',
    tags: ['hexa_60'],
    popularity: 9,
    note: 'Lateral-esquerdo marcante das campanhas do Hexa.'
  },
  {
    id: 'fraga',
    name: 'Fraga',
    aliases: [],
    positions: ['ZAG'],
    decades: ['1960s'],
    yearsLabel: '1964–1968',
    tags: ['hexa_60'],
    popularity: 6,
    note: 'Zagueiro campeão na era dourada do Hexacampeonato.'
  },
  {
    id: 'rinaldo',
    name: 'Rinaldo',
    aliases: ['Rinaldo Amorim'],
    positions: ['ATA'],
    decades: ['1960s'],
    yearsLabel: '1960–1964',
    tags: ['hexa_60'],
    popularity: 12,
    note: 'Ponta-esquerda campeão no início do Hexa antes de ir à Seleção.'
  },

  // ============================================================================
  // ANOS 1970, 1980 E 1990
  // ============================================================================
  {
    id: 'marinho-chagas',
    name: 'Marinho Chagas',
    aliases: ['Bruxa'],
    positions: ['LAT'],
    decades: ['1970s'],
    yearsLabel: '1970–1972',
    tags: [],
    popularity: 47,
    note: 'Lendário lateral-esquerdo que brilhou nos Aflitos antes da Copa de 1974.'
  },
  {
    id: 'jorge-mendonca',
    name: 'Jorge Mendonça',
    aliases: ['Jorge Mendonca'],
    positions: ['MEI', 'ATA'],
    decades: ['1970s'],
    yearsLabel: '1973–1976',
    tags: ['campeao_pe_70_80_90'],
    popularity: 62,
    note: 'Craque campeão de 1974; fez 8 gols num só jogo contra o Santo Amaro.'
  },
  {
    id: 'neneca-70',
    name: 'Neneca',
    fullName: 'Hélio Miguel',
    aliases: ['Helio Miguel', 'Goleiro Neneca'],
    positions: ['GOL'],
    decades: ['1970s'],
    yearsLabel: '1974–1976',
    tags: ['campeao_pe_70_80_90'],
    popularity: 49,
    note: 'Goleiro histórico que alcançou recorde mundial de 1.636 minutos sem sofrer gols.'
  },
  {
    id: 'baiano',
    name: 'Baiano',
    aliases: [],
    positions: ['LAT', 'MEI'],
    decades: ['1980s'],
    yearsLabel: '1982–1986',
    tags: ['artilheiro_100', 'campeao_pe_70_80_90'],
    popularity: 63,
    note: 'Lateral-artilheiro com impressionantes 181 gols e bicampeão 1984/1985.'
  },
  {
    id: 'mirandinha',
    name: 'Mirandinha',
    aliases: [],
    positions: ['ATA'],
    decades: ['1980s'],
    yearsLabel: '1983–1984',
    tags: ['campeao_pe_70_80_90'],
    popularity: 27,
    note: 'Atacante veloz que brilhou nos Aflitos nos anos 80 antes de jogar na Inglaterra.'
  },
  {
    id: 'lourival',
    name: 'Lourival',
    aliases: ['Pulmao dos Aflitos', 'Pulmão dos Aflitos'],
    positions: ['VOL'],
    decades: ['1980s'],
    yearsLabel: '1980–1989',
    tags: ['campeao_pe_70_80_90', 'capitao_historico'],
    popularity: 26,
    note: 'Conhecido como "O Pulmão dos Aflitos", um dos recordistas de jogos do clube.'
  },
  {
    id: 'bizu',
    name: 'Bizu',
    fullName: 'Cláudio Tavares Gonçalves',
    aliases: ['Claudio Bizu'],
    positions: ['ATA'],
    decades: ['1980s', '1990s'],
    yearsLabel: '1988–1994',
    tags: ['artilheiro_100', 'campeao_pe_70_80_90'],
    popularity: 83,
    note: 'Ídolo artilheiro (114 gols), campeão de 1989 e Bola de Prata da Placar.'
  },
  {
    id: 'nivaldo',
    name: 'Nivaldo',
    aliases: [],
    positions: ['ATA'],
    decades: ['1980s', '1990s'],
    yearsLabel: '1988–1992',
    tags: ['campeao_pe_70_80_90'],
    popularity: 30,
    note: 'Autor do gol mais rápido da história do Brasileirão (8 segundos, em 1989).'
  },

  // ============================================================================
  // ANOS 2000 — CENTENÁRIO (2001), BI (2002), 2004, ACESSO 2006 E SÉRIE A 2007-09
  // ============================================================================
  {
    id: 'kuki',
    name: 'Kuki',
    fullName: 'Sílvio Luiz Borba da Silva',
    aliases: ['Baixinho', 'Silvio Luiz Borba'],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2001–2009',
    tags: [
      'artilheiro_100',
      'campeao_pe_2000s',
      'acesso_2006',
      'serie_a_2007_2009',
      'capitao_historico'
    ],
    popularity: 99,
    note: 'Recordista de jogos (387) e maior ídolo do Náutico no século XXI (184 gols).'
  },
  {
    id: 'sangaletti',
    name: 'Sangaletti',
    fullName: 'Marcelo Antônio Sangaletti',
    aliases: ['Sangaleti'],
    positions: ['ZAG', 'VOL'],
    decades: ['2000s'],
    yearsLabel: '2001–2002',
    tags: ['campeao_pe_2000s', 'capitao_historico'],
    popularity: 66,
    note: 'Capitão do título do Centenário em 2001 e do bicampeonato em 2002.'
  },
  {
    id: 'turatto',
    name: 'Turatto',
    aliases: ['Turato'],
    positions: ['ZAG'],
    decades: ['2000s'],
    yearsLabel: '2001',
    tags: ['campeao_pe_2000s'],
    popularity: 8,
    note: 'Zagueiro titular na final do título do Centenário em 2001.'
  },
  {
    id: 'gledson',
    name: 'Glédson',
    aliases: ['Gledson', 'Goleiro Gledson'],
    positions: ['GOL'],
    decades: ['2000s', '2010s'],
    yearsLabel: '2001 / 2010–2012',
    tags: ['campeao_pe_2000s', 'acesso_2011', 'serie_a_2012_2013'],
    popularity: 32,
    note: 'Goleiro campeão no Centenário (2001) e presente no acesso de 2011.'
  },
  {
    id: 'nilson-goleiro',
    name: 'Nílson',
    aliases: ['Nilson', 'Goleiro Nilson'],
    positions: ['GOL'],
    decades: ['2000s'],
    yearsLabel: '2004',
    tags: ['campeao_pe_2000s'],
    popularity: 22,
    note: 'Goleiro titular no histórico 3x0 da final do Pernambucano de 2004.'
  },
  {
    id: 'batata',
    name: 'Batata',
    aliases: ['Zagueiro Batata'],
    positions: ['ZAG'],
    decades: ['2000s'],
    yearsLabel: '2004–2005',
    tags: ['campeao_pe_2000s'],
    popularity: 31,
    note: 'Zagueiro que abriu o placar no 3x0 da final do Pernambucano de 2004.'
  },
  {
    id: 'jorge-henrique',
    name: 'Jorge Henrique',
    aliases: [],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2003–2004',
    tags: ['campeao_pe_2000s', 'base_timbu'],
    popularity: 74,
    note: 'Revelado nos Aflitos, marcou gol na final de 2004 antes de brilhar no Corinthians.'
  },
  {
    id: 'chicao',
    name: 'Chicão',
    aliases: ['Chicao', 'Volante Chicao'],
    positions: ['VOL'],
    decades: ['2000s'],
    yearsLabel: '2004',
    tags: ['campeao_pe_2000s'],
    popularity: 11,
    note: 'Volante titular na conquista estadual de 2004.'
  },
  {
    id: 'eduardo-allax',
    name: 'Eduardo',
    fullName: 'Eduardo Allax Scherpel',
    aliases: ['Eduardo Allax', 'Goleiro Eduardo'],
    positions: ['GOL'],
    decades: ['2000s'],
    yearsLabel: '2006–2009',
    tags: ['acesso_2006', 'serie_a_2007_2009'],
    popularity: 42,
    note: 'Goleiro titular no jogo do acesso em 2006 e nas campanhas da Série A.'
  },
  {
    id: 'capixaba',
    name: 'Capixaba',
    fullName: 'Luís Carlos Capixaba',
    aliases: ['Luis Carlos Capixaba', 'Luiz Carlos Capixaba'],
    positions: ['MEI'],
    decades: ['2000s'],
    yearsLabel: '2006',
    tags: ['acesso_2006'],
    popularity: 50,
    note: 'Autor do primeiro gol nos 2x0 contra o Ituano que selaram o acesso de 2006.'
  },
  {
    id: 'nildo',
    name: 'Nildo',
    aliases: ['Meia Nildo'],
    positions: ['MEI'],
    decades: ['2000s'],
    yearsLabel: '2006',
    tags: ['acesso_2006'],
    popularity: 33,
    note: 'Camisa 10 e um dos grandes destaques técnicos do acesso à Série A em 2006.'
  },
  {
    id: 'felipe-atacante',
    name: 'Felipe',
    aliases: ['Felipe Pinto', 'Atacante Felipe'],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2006–2008',
    tags: ['acesso_2006', 'serie_a_2007_2009'],
    popularity: 51,
    note: 'Marcou no jogo do acesso em 2006 e foi artilheiro do time na Série A de 2008.'
  },
  {
    id: 'marcelo-ramos',
    name: 'Marcelo Ramos',
    aliases: [],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2006',
    tags: ['acesso_2006'],
    popularity: 21,
    note: 'Centroavante experiente que participou da campanha do acesso em 2006.'
  },
  {
    id: 'sergio-manoel',
    name: 'Sérgio Manoel',
    aliases: ['Sergio Manoel'],
    positions: ['MEI'],
    decades: ['2000s'],
    yearsLabel: '2006',
    tags: ['acesso_2006'],
    popularity: 15,
    note: 'Meia experiente que entrou em campo no jogo do acesso contra o Ituano em 2006.'
  },
  {
    id: 'vagner-rosa',
    name: 'Vágner Rosa',
    aliases: ['Vagner Rosa'],
    positions: ['VOL'],
    decades: ['2000s'],
    yearsLabel: '2006',
    tags: ['acesso_2006'],
    popularity: 5,
    note: 'Volante titular na partida decisiva do acesso de 2006 nos Aflitos.'
  },
  {
    id: 'sidny',
    name: 'Sidny',
    aliases: ['Sidney', 'Lateral Sidny'],
    positions: ['LAT'],
    decades: ['2000s'],
    yearsLabel: '2006–2007 / 2009',
    tags: ['acesso_2006', 'serie_a_2007_2009'],
    popularity: 29,
    note: 'Lateral-direito titular no acesso de 2006 e na Série A de 2007.'
  },
  {
    id: 'acosta',
    name: 'Acosta',
    fullName: 'Alberto Martín Acosta Martínez',
    aliases: ['Beto Acosta'],
    positions: ['ATA', 'MEI'],
    decades: ['2000s'],
    yearsLabel: '2007 / 2009',
    tags: ['serie_a_2007_2009', 'estrangeiro'],
    popularity: 89,
    note: 'Ídolo uruguaio, Bola de Prata e vice-artilheiro do Brasileirão 2007 com 19 gols.'
  },
  {
    id: 'geraldo',
    name: 'Geraldo',
    aliases: ['Meia Geraldo'],
    positions: ['MEI'],
    decades: ['2000s'],
    yearsLabel: '2007–2008',
    tags: ['serie_a_2007_2009'],
    popularity: 64,
    note: 'Meia angolano-brasileiro cerebral das campanhas de permanência na Série A.'
  },
  {
    id: 'vagner-silva',
    name: 'Vagner Silva',
    aliases: ['Vagner', 'Zagueiro Vagner'],
    positions: ['ZAG'],
    decades: ['2000s'],
    yearsLabel: '2007–2008',
    tags: ['serie_a_2007_2009'],
    popularity: 25,
    note: 'Xerife da zaga alvirrubra nas temporadas de 2007 e 2008 na Série A.'
  },
  {
    id: 'ruy-cabecao',
    name: 'Ruy',
    aliases: ['Ruy Cabecao', 'Ruy Cabeção', 'Rui Cabecao'],
    positions: ['LAT', 'MEI'],
    decades: ['2000s'],
    yearsLabel: '2008',
    tags: ['serie_a_2007_2009'],
    popularity: 35,
    note: 'Ala/lateral de destaque na permanência do Náutico na Série A de 2008.'
  },
  {
    id: 'derley',
    name: 'Derley',
    aliases: [],
    positions: ['VOL'],
    decades: ['2000s', '2010s'],
    yearsLabel: '2008–2012',
    tags: ['serie_a_2007_2009', 'acesso_2011', 'serie_a_2012_2013', 'base_timbu'],
    popularity: 48,
    note: 'Volante revelado no clube, símbolo de raça na Série A e no acesso de 2011.'
  },
  {
    id: 'ticao',
    name: 'Ticão',
    aliases: ['Ticao'],
    positions: ['VOL'],
    decades: ['2000s'],
    yearsLabel: '2008',
    tags: ['serie_a_2007_2009'],
    popularity: 17,
    note: 'Volante titular em boa parte da campanha da Série A de 2008.'
  },
  {
    id: 'carlinhos-bala',
    name: 'Carlinhos Bala',
    aliases: ['Bala'],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2009',
    tags: ['serie_a_2007_2009'],
    popularity: 73,
    note: 'Atacante pernambucano que defendeu o Timbu na Série A de 2009.'
  },
  {
    id: 'gilmar-atacante',
    name: 'Gilmar',
    aliases: ['Gilmar Silva'],
    positions: ['ATA'],
    decades: ['2000s'],
    yearsLabel: '2008–2009',
    tags: ['serie_a_2007_2009'],
    popularity: 37,
    note: 'Meia-atacante artilheiro do Náutico no Brasileirão de 2009 antes de ir ao Guingamp.'
  },

  // ============================================================================
  // ANOS 2010–2017 — ACESSO 2011, SÉRIE A 2012/2013 E SÉRIE B
  // ============================================================================
  {
    id: 'kieza',
    name: 'Kieza',
    fullName: 'Welker Marçal Almeida',
    aliases: ['K9', 'Kiesa'],
    positions: ['ATA'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2011–2012 / 2020–2022',
    tags: ['acesso_2011', 'serie_a_2012_2013', 'bicampeao_2021_2022', 'capitao_historico'],
    popularity: 97,
    note: 'Ídolo artilheiro (K9) do acesso de 2011, da Série A 2012 e bicampeão 2021/2022.'
  },
  {
    id: 'souza-ferrugem',
    name: 'Souza',
    fullName: 'Wellington Souza Silva',
    aliases: ['Wellington Souza', 'Souza Ferrugem'],
    positions: ['MEI'],
    decades: ['2010s'],
    yearsLabel: '2012',
    tags: ['serie_a_2012_2013'],
    popularity: 76,
    note: 'Maestro das bolas paradas e artilheiro do Timbu na Série A de 2012 (14 gols).'
  },
  {
    id: 'araujo',
    name: 'Araújo',
    aliases: ['Araujo', 'Atacante Araujo'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2012',
    tags: ['serie_a_2012_2013'],
    popularity: 53,
    note: 'Atacante decisivo na grande campanha do 12º lugar na Série A de 2012.'
  },
  {
    id: 'rhayner',
    name: 'Rhayner',
    aliases: ['Rainer', 'Rayner'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2012',
    tags: ['serie_a_2012_2013'],
    popularity: 52,
    note: 'Xodó de velocidade e entrega pela ponta na Série A de 2012.'
  },
  {
    id: 'martinez',
    name: 'Martinez',
    fullName: 'Flávio Donizete Martinez',
    aliases: ['Martínez'],
    positions: ['VOL', 'MEI'],
    decades: ['2010s'],
    yearsLabel: '2012–2013',
    tags: ['serie_a_2012_2013', 'capitao_historico'],
    popularity: 50,
    note: 'Volante e capitão da campanha histórica do Náutico na Série A de 2012.'
  },
  {
    id: 'elicarlos',
    name: 'Elicarlos',
    aliases: ['Eli Carlos'],
    positions: ['VOL'],
    decades: ['2000s', '2010s'],
    yearsLabel: '2006–2008 / 2011–2015',
    tags: ['acesso_2006', 'serie_a_2007_2009', 'acesso_2011', 'serie_a_2012_2013', 'base_timbu'],
    popularity: 49,
    note: 'Volante com mais de 250 jogos pelo Náutico, presente nos acessos de 2006 e 2011.'
  },
  {
    id: 'ronaldo-alves',
    name: 'Ronaldo Alves',
    aliases: [],
    positions: ['ZAG'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2011–2012 / 2015–2016 / 2020–2021',
    tags: ['acesso_2011', 'serie_a_2012_2013', 'bicampeao_2021_2022'],
    popularity: 58,
    note: 'Zagueiro artilheiro de várias passagens, acesso em 2011 e campeão em 2021.'
  },
  {
    id: 'marlon',
    name: 'Marlon',
    aliases: ['Zagueiro Marlon'],
    positions: ['ZAG', 'LAT'],
    decades: ['2010s'],
    yearsLabel: '2011–2012',
    tags: ['acesso_2011', 'serie_a_2012_2013'],
    popularity: 12,
    note: 'Defensor titular na campanha do vice da Série B de 2011 e Série A de 2012.'
  },
  {
    id: 'douglas-santos',
    name: 'Douglas Santos',
    aliases: [],
    positions: ['LAT'],
    decades: ['2010s'],
    yearsLabel: '2012–2013',
    tags: ['serie_a_2012_2013', 'base_timbu'],
    popularity: 72,
    note: 'Joia da base alvirrubra em 2012, depois campeão olímpico com a Seleção.'
  },
  {
    id: 'rogerio',
    name: 'Rogério',
    aliases: ['Rogerio', 'Neymar do Nordeste'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2011–2014',
    tags: ['acesso_2011', 'serie_a_2012_2013'],
    popularity: 41,
    note: 'Atacante veloz que despontou nos Aflitos entre o acesso de 2011 e a Série A.'
  },
  {
    id: 'julio-cesar',
    name: 'Júlio César',
    aliases: ['Julio Cesar', 'Goleiro Julio Cesar'],
    positions: ['GOL'],
    decades: ['2010s'],
    yearsLabel: '2014–2016',
    tags: ['capitao_historico'],
    popularity: 68,
    note: 'Paredão e líder do elenco alvirrubro nas Séries B de 2014 a 2016.'
  },
  {
    id: 'gaston-filgueira',
    name: 'Gastón Filgueira',
    aliases: ['Gaston Filgueira', 'Filgueira'],
    positions: ['LAT'],
    decades: ['2010s'],
    yearsLabel: '2015–2016',
    tags: ['estrangeiro'],
    popularity: 43,
    note: 'Lateral-esquerdo uruguaio com mais de 100 jogos pelo Timbu.'
  },
  {
    id: 'bergson',
    name: 'Bérgson',
    aliases: ['Bergson'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2015–2016',
    tags: [],
    popularity: 39,
    note: 'Atacante de destaque do Timbu nas campanhas da Série B de 2015 e 2016.'
  },
  {
    id: 'rony',
    name: 'Rony',
    aliases: ['Roni', 'Rony Rustico'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2016',
    tags: [],
    popularity: 73,
    note: 'Artilheiro do Náutico na Série B de 2016 (11 gols) antes de brilhar nacionalmente.'
  },
  {
    id: 'joao-ananias',
    name: 'João Ananias',
    aliases: ['Joao Ananias'],
    positions: ['VOL', 'LAT'],
    decades: ['2010s'],
    yearsLabel: '2011–2017',
    tags: ['base_timbu', 'serie_a_2012_2013'],
    popularity: 28,
    note: 'Cria da base que ultrapassou 150 partidas profissionais pelo Náutico.'
  },
  {
    id: 'marco-antonio',
    name: 'Marco Antônio',
    aliases: ['Marco Antonio'],
    positions: ['MEI'],
    decades: ['2000s', '2010s', '2020s'],
    yearsLabel: '2004 / 2016–2017 / 2024–2025',
    tags: ['campeao_pe_2000s', 'elenco_2024_2026'],
    popularity: 26,
    note: 'Nome presente em diferentes gerações de meias do Náutico (2004, 2016 e 2024).'
  },
  {
    id: 'renan-oliveira',
    name: 'Renan Oliveira',
    aliases: [],
    positions: ['MEI'],
    decades: ['2010s'],
    yearsLabel: '2016',
    tags: [],
    popularity: 18,
    note: 'Meia titular na boa campanha da Série B de 2016 (5º lugar).'
  },
  {
    id: 'tiago-alves',
    name: 'Tiago Alves',
    aliases: [],
    positions: ['ZAG'],
    decades: ['2010s'],
    yearsLabel: '2017',
    tags: [],
    popularity: 17,
    note: 'Zagueiro experiente que liderou a defesa alvirrubra em 2017.'
  },

  // ============================================================================
  // 2018–2022 — CAMPEÃO PE 2018, SÉRIE C 2019 E BICAMPEÃO PE 2021/2022
  // ============================================================================
  {
    id: 'ortigoza',
    name: 'Ortigoza',
    fullName: 'José María Ortigoza Ortiz',
    aliases: ['Jose Ortigoza', 'Ortigosa'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2018',
    tags: ['campeao_pe_2018', 'estrangeiro'],
    popularity: 85,
    note: 'Paraguaio artilheiro e gol na final do Pernambucano 2018 que encerrou o jejum.'
  },
  {
    id: 'wallace-pernambucano',
    name: 'Wallace Pernambucano',
    aliases: ['Tanque', 'Wallace'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2018–2019',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019'],
    popularity: 86,
    note: 'O "Tanque", campeão estadual em 2018 e do título nacional da Série C em 2019.'
  },
  {
    id: 'camutanga',
    name: 'Camutanga',
    fullName: 'Cleidson Andrade de Souza Silva',
    aliases: ['Camutaga'],
    positions: ['ZAG'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2018–2022',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019', 'bicampeao_2021_2022', 'capitao_historico'],
    popularity: 84,
    note: 'Xerife multicampeão pelo Náutico: PE 2018, Série C 2019 e Bi PE 2021/2022.'
  },
  {
    id: 'robinho',
    name: 'Robinho',
    aliases: [],
    positions: ['ATA'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2018 / 2022',
    tags: ['campeao_pe_2018', 'bicampeao_2021_2022', 'base_timbu'],
    popularity: 59,
    note: 'Cria da base, titular nas finais estaduais vencidas em 2018 e 2022.'
  },
  {
    id: 'bruno-goleiro',
    name: 'Bruno',
    aliases: ['Goleiro Bruno'],
    positions: ['GOL'],
    decades: ['2010s'],
    yearsLabel: '2017–2020',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019', 'base_timbu'],
    popularity: 14,
    note: 'Goleiro prata da casa titular na final do Pernambucano de 2018.'
  },
  {
    id: 'thiago-ennes',
    name: 'Thiago Ennes',
    aliases: [],
    positions: ['LAT'],
    decades: ['2010s'],
    yearsLabel: '2018',
    tags: ['campeao_pe_2018'],
    popularity: 9,
    note: 'Lateral-direito titular na decisão do título pernambucano de 2018.'
  },
  {
    id: 'junior-timbo',
    name: 'Júnior Timbó',
    aliases: ['Junior Timbo', 'Timbo'],
    positions: ['MEI'],
    decades: ['2010s'],
    yearsLabel: '2018',
    tags: ['campeao_pe_2018'],
    popularity: 8,
    note: 'Meia titular na vitória da final do Pernambucano de 2018.'
  },
  {
    id: 'josa',
    name: 'Josa',
    aliases: [],
    positions: ['VOL'],
    decades: ['2010s'],
    yearsLabel: '2018–2020',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019', 'capitao_historico'],
    popularity: 42,
    note: 'Volante e capitão nos títulos do Pernambucano 2018 e da Série C 2019.'
  },
  {
    id: 'jefferson-goleiro',
    name: 'Jefferson',
    fullName: 'Jefferson Gomes de Oliveira',
    aliases: ['Goleiro Jefferson'],
    positions: ['GOL'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2016–2021',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019', 'base_timbu'],
    popularity: 70,
    note: 'Goleiro formado no clube e herói nos pênaltis do acesso contra o Paysandu em 2019.'
  },
  {
    id: 'jean-carlos',
    name: 'Jean Carlos',
    aliases: ['Magico', 'Mágico', 'Jean'],
    positions: ['MEI'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2019–2022 / 2025–2026',
    tags: ['campeao_serie_c_2019', 'bicampeao_2021_2022', 'elenco_2024_2026'],
    popularity: 96,
    note: 'Camisa 10 "Mágico", campeão da Série C 2019 e bicampeão estadual 2021/2022.'
  },
  {
    id: 'hereda',
    name: 'Hereda',
    aliases: [],
    positions: ['LAT'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2018–2022',
    tags: ['campeao_serie_c_2019', 'bicampeao_2021_2022', 'base_timbu'],
    popularity: 80,
    note: 'Lateral-direito formado na base, titular na Série C 2019 e no Bi 2021/2022.'
  },
  {
    id: 'thiago-atacante',
    name: 'Thiago',
    aliases: ['Thiaguinho'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2018–2019',
    tags: ['campeao_serie_c_2019', 'base_timbu'],
    popularity: 60,
    note: 'Joia da base, fez o gol da reabertura dos Aflitos e brilhou na Série C 2019.'
  },
  {
    id: 'matheus-carvalho',
    name: 'Matheus Carvalho',
    aliases: [],
    positions: ['ATA'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2019–2020',
    tags: ['campeao_serie_c_2019'],
    popularity: 24,
    note: 'Autor do gol heroico nos acréscimos contra o Paysandu e campeão da Série C 2019.'
  },
  {
    id: 'alvaro',
    name: 'Álvaro',
    aliases: ['Alvaro'],
    positions: ['ATA'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2019–2021',
    tags: ['campeao_serie_c_2019'],
    popularity: 21,
    note: 'Atacante decisivo na reta final e decisão do título da Série C de 2019.'
  },
  {
    id: 'diego-silva',
    name: 'Diego Silva',
    aliases: ['Zagueiro Diego'],
    positions: ['ZAG'],
    decades: ['2010s'],
    yearsLabel: '2019',
    tags: ['campeao_serie_c_2019'],
    popularity: 11,
    note: 'Zagueiro titular na final do título brasileiro da Série C de 2019.'
  },
  {
    id: 'fernando-lombardi',
    name: 'Fernando Lombardi',
    aliases: ['Lombardi'],
    positions: ['ZAG'],
    decades: ['2010s'],
    yearsLabel: '2019–2020',
    tags: ['campeao_serie_c_2019'],
    popularity: 11,
    note: 'Zagueiro experiente titular na conquista da Série C de 2019.'
  },
  {
    id: 'wilian-simoes',
    name: 'Wilian Simões',
    aliases: ['Willian Simoes', 'William Simoes', 'Wilian Simoes'],
    positions: ['LAT'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2019–2020',
    tags: ['campeao_serie_c_2019'],
    popularity: 10,
    note: 'Lateral-esquerdo titular na campanha campeã da Série C de 2019.'
  },
  {
    id: 'jimenez',
    name: 'Jiménez',
    aliases: ['Jimenez', 'Jorge Jimenez'],
    positions: ['VOL'],
    decades: ['2010s'],
    yearsLabel: '2018–2019',
    tags: ['campeao_serie_c_2019', 'estrangeiro'],
    popularity: 13,
    note: 'Volante paraguaio campeão brasileiro da Série C de 2019 com o Timbu.'
  },
  {
    id: 'jeferson-nem',
    name: 'Jeferson Nem',
    aliases: ['Jefferson Nem'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2019',
    tags: ['campeao_serie_c_2019', 'base_timbu'],
    popularity: 9,
    note: 'Atacante prata da casa que atuou na decisão da Série C de 2019.'
  },
  {
    id: 'erick',
    name: 'Erick',
    aliases: ['Atacante Erick'],
    positions: ['ATA'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2017 / 2020–2021',
    tags: ['bicampeao_2021_2022', 'base_timbu'],
    popularity: 82,
    note: 'Ponta revelado nos Aflitos, vendido ao Braga e campeão pernambucano em 2021.'
  },
  {
    id: 'rhaldney',
    name: 'Rhaldney',
    aliases: ['Raldney'],
    positions: ['VOL'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2019–2022',
    tags: ['campeao_serie_c_2019', 'bicampeao_2021_2022', 'base_timbu'],
    popularity: 65,
    note: 'Motorzinho formado na base, campeão da Série C 2019 e bicampeão PE 2021/2022.'
  },
  {
    id: 'vinicius',
    name: 'Vinícius',
    aliases: ['Vinicius', 'Vini'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2021 / 2025–2026',
    tags: ['bicampeao_2021_2022', 'elenco_2024_2026'],
    popularity: 80,
    note: 'Destaque do título de 2021 e da arrancada na Série B, retornando ao clube em 2025.'
  },
  {
    id: 'bryan',
    name: 'Bryan',
    aliases: [],
    positions: ['LAT'],
    decades: ['2020s'],
    yearsLabel: '2020–2023',
    tags: ['bicampeao_2021_2022'],
    popularity: 40,
    note: 'Lateral polivalente bicampeão pernambucano em 2021 e 2022.'
  },
  {
    id: 'djavan',
    name: 'Djavan',
    aliases: [],
    positions: ['VOL'],
    decades: ['2020s'],
    yearsLabel: '2020–2022',
    tags: ['bicampeao_2021_2022'],
    popularity: 35,
    note: 'Primeiro volante titular nas finais estaduais de 2021 e 2022.'
  },
  {
    id: 'alex-alves',
    name: 'Alex Alves',
    aliases: ['Goleiro Alex Alves'],
    positions: ['GOL'],
    decades: ['2020s'],
    yearsLabel: '2021',
    tags: ['bicampeao_2021_2022'],
    popularity: 36,
    note: 'Goleiro titular na conquista do Pernambucano de 2021 nos Aflitos.'
  },
  {
    id: 'wagner-leonardo',
    name: 'Wagner Leonardo',
    aliases: [],
    positions: ['ZAG'],
    decades: ['2020s'],
    yearsLabel: '2021',
    tags: ['bicampeao_2021_2022'],
    popularity: 38,
    note: 'Zagueiro titular na campanha invicta e no título estadual de 2021.'
  },
  {
    id: 'giovanny',
    name: 'Giovanny',
    aliases: ['Giovani'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2021',
    tags: ['bicampeao_2021_2022'],
    popularity: 20,
    note: 'Converteu pênalti decisivo na final do título pernambucano de 2021.'
  },
  {
    id: 'guillermo-paiva',
    name: 'Guillermo Paiva',
    aliases: ['Paiva'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2020–2021',
    tags: ['bicampeao_2021_2022', 'estrangeiro'],
    popularity: 25,
    note: 'Atacante paraguaio que defendeu o Timbu entre 2020 e 2021.'
  },
  {
    id: 'lucas-perri',
    name: 'Lucas Perri',
    aliases: ['Perri'],
    positions: ['GOL'],
    decades: ['2020s'],
    yearsLabel: '2022',
    tags: ['bicampeao_2021_2022'],
    popularity: 75,
    note: 'Herói nos pênaltis do título pernambucano de 2022 antes de chegar à Seleção.'
  },
  {
    id: 'carlao',
    name: 'Carlão',
    aliases: ['Carlao'],
    positions: ['ZAG'],
    decades: ['2020s'],
    yearsLabel: '2021–2022',
    tags: ['bicampeao_2021_2022'],
    popularity: 19,
    note: 'Zagueiro titular na decisão do Campeonato Pernambucano de 2022.'
  },
  {
    id: 'junior-tavares',
    name: 'Júnior Tavares',
    aliases: ['Junior Tavares'],
    positions: ['LAT'],
    decades: ['2020s'],
    yearsLabel: '2021–2022',
    tags: ['bicampeao_2021_2022'],
    popularity: 19,
    note: 'Lateral-esquerdo titular na final do título estadual de 2022.'
  },
  {
    id: 'victor-ferraz',
    name: 'Victor Ferraz',
    aliases: ['Vitor Ferraz'],
    positions: ['LAT', 'MEI'],
    decades: ['2020s'],
    yearsLabel: '2022–2023',
    tags: ['bicampeao_2021_2022', 'capitao_historico'],
    popularity: 42,
    note: 'Experiente lateral que atuou pelo Timbu em 2022 e 2023.'
  },

  // ============================================================================
  // CICLO RECENTE E ELENCO ATUAL (2023–2026)
  // ============================================================================
  {
    id: 'vagner-goleiro',
    name: 'Vagner',
    aliases: ['Goleiro Vagner'],
    positions: ['GOL'],
    decades: ['2020s'],
    yearsLabel: '2023–2024',
    tags: ['elenco_2024_2026'],
    popularity: 34,
    note: 'Goleiro titular do Náutico na temporada de 2023 e início de 2024.'
  },
  {
    id: 'paulo-sergio',
    name: 'Paulo Sérgio',
    aliases: ['Paulo Sergio', 'PS9'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2024–2026',
    tags: ['elenco_2024_2026'],
    popularity: 92,
    note: 'Centroavante artilheiro e principal referência ofensiva do Timbu de 2024 a 2026.'
  },
  {
    id: 'patrick-allan',
    name: 'Patrick Allan',
    aliases: ['Patrick Alan'],
    positions: ['MEI'],
    decades: ['2020s'],
    yearsLabel: '2024–2025',
    tags: ['elenco_2024_2026'],
    popularity: 62,
    note: 'Meia criativo e titular constante do Náutico em 2024 e 2025.'
  },
  {
    id: 'bruno-mezenga',
    name: 'Bruno Mezenga',
    aliases: ['Mezenga'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2024–2025',
    tags: ['elenco_2024_2026'],
    popularity: 57,
    note: 'Centroavante de gols importantes pelo Náutico nas temporadas 2024 e 2025.'
  },
  {
    id: 'muriel',
    name: 'Muriel',
    aliases: ['Goleiro Muriel'],
    positions: ['GOL'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 58,
    note: 'Experiente goleiro do plantel alvirrubro no ciclo 2025–2026.'
  },
  {
    id: 'gaston-guruceaga',
    name: 'Gastón Guruceaga',
    aliases: ['Gaston Guruceaga', 'Guruceaga'],
    positions: ['GOL'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026', 'estrangeiro'],
    popularity: 21,
    note: 'Goleiro uruguaio do elenco do Náutico no ciclo 2025–2026.'
  },
  {
    id: 'arnaldo',
    name: 'Arnaldo',
    aliases: ['Lateral Arnaldo'],
    positions: ['LAT'],
    decades: ['2020s'],
    yearsLabel: '2024–2026',
    tags: ['elenco_2024_2026'],
    popularity: 28,
    note: 'Lateral-direito regular do Náutico entre 2024 e 2026.'
  },
  {
    id: 'luiz-paulo',
    name: 'Luiz Paulo',
    aliases: [],
    positions: ['LAT'],
    decades: ['2020s'],
    yearsLabel: '2024–2026',
    tags: ['elenco_2024_2026'],
    popularity: 22,
    note: 'Lateral-esquerdo de muita entrega no elenco alvirrubro entre 2024 e 2026.'
  },
  {
    id: 'auremir',
    name: 'Auremir',
    aliases: [],
    positions: ['VOL', 'LAT'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2012–2013 / 2025–2026',
    tags: ['base_timbu', 'serie_a_2012_2013', 'elenco_2024_2026'],
    popularity: 27,
    note: 'Revelado na base do Náutico em 2012, retornou ao clube em 2025.'
  },
  {
    id: 'wenderson',
    name: 'Wenderson',
    aliases: [],
    positions: ['VOL'],
    decades: ['2020s'],
    yearsLabel: '2024–2026',
    tags: ['elenco_2024_2026'],
    popularity: 16,
    note: 'Volante do elenco alvirrubro nas temporadas recentes.'
  },
  {
    id: 'mateus-silva',
    name: 'Mateus Silva',
    aliases: [],
    positions: ['ZAG'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 20,
    note: 'Zagueiro do sistema defensivo do Náutico em 2025–2026.'
  },
  {
    id: 'fagner-alemao',
    name: 'Fagner Alemão',
    aliases: ['Fagner Alemao'],
    positions: ['ZAG'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 15,
    note: 'Zagueiro contratado para a defesa alvirrubra no ciclo 2025–2026.'
  },
  {
    id: 'igor-fernandes',
    name: 'Igor Fernandes',
    aliases: [],
    positions: ['LAT', 'ZAG'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 14,
    note: 'Defensor canhoto do elenco alvirrubro em 2025–2026.'
  },
  {
    id: 'kayon',
    name: 'Kayon',
    aliases: [],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2023–2026',
    tags: ['base_timbu', 'elenco_2024_2026'],
    popularity: 24,
    note: 'Jovem atacante formado nas categorias de base do Náutico.'
  },
  {
    id: 'thalissinho',
    name: 'Thalissinho',
    aliases: ['Talissinho'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2024–2025',
    tags: ['base_timbu', 'elenco_2024_2026'],
    popularity: 16,
    note: 'Atacante prata da casa promovido ao profissional em 2024.'
  },
  {
    id: 'junior-todinho',
    name: 'Júnior Todinho',
    aliases: ['Junior Todinho', 'Todinho'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 18,
    note: 'Atacante do elenco alvirrubro no ciclo 2025–2026.'
  },
  {
    id: 'caio-dantas',
    name: 'Caio Dantas',
    aliases: [],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026'],
    popularity: 19,
    note: 'Centroavante que reforçou o setor ofensivo do Náutico.'
  },
  {
    id: 'benjamin-borasi',
    name: 'Benjamín Borasi',
    aliases: ['Benjamin Borasi', 'Borasi'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026', 'estrangeiro'],
    popularity: 6,
    note: 'Atacante argentino com passagem pelo Náutico no ciclo 2025–2026.'
  },
  {
    id: 'patricio-nunez',
    name: 'Patricio Núñez',
    aliases: ['Patricio Nunez', 'Pato Nunez', 'Pato Núñez'],
    positions: ['MEI'],
    decades: ['2020s'],
    yearsLabel: '2025–2026',
    tags: ['elenco_2024_2026', 'estrangeiro'],
    popularity: 4,
    note: 'Meia estrangeiro (Pato Núñez) integrante do elenco recente do Náutico.'
  },
  {
    id: 'dada-maravilha',
    name: 'Dadá Maravilha',
    fullName: 'Dario José dos Santos',
    aliases: ['Dada Maravilha', 'Dario'],
    positions: ['ATA'],
    decades: ['1980s'],
    yearsLabel: '1980',
    tags: [],
    popularity: 54,
    note: 'O folclórico centroavante artilheiro vestiu a camisa do Náutico em 1980.'
  },
  {
    id: 'rodolpho',
    name: 'Rodolpho',
    aliases: ['Rodolfo', 'Goleiro Rodolpho'],
    positions: ['GOL'],
    decades: ['2000s'],
    yearsLabel: '2001–2007',
    tags: ['base_timbu', 'campeao_pe_2000s', 'acesso_2006'],
    popularity: 46,
    note: 'Goleiro revelado nos Aflitos e titular do clube em meados dos anos 2000.'
  },
  {
    id: 'radames',
    name: 'Radamés',
    aliases: ['Radames'],
    positions: ['VOL'],
    decades: ['2000s'],
    yearsLabel: '2007–2008',
    tags: ['serie_a_2007_2009'],
    popularity: 36,
    note: 'Volante que disputou as temporadas de 2007 e 2008 da Série A pelo Timbu.'
  },
  {
    id: 'maikon-leite',
    name: 'Maikon Leite',
    aliases: ['Maicon Leite'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2013',
    tags: ['serie_a_2012_2013'],
    popularity: 46,
    note: 'Atacante velocista que atuou pelo Náutico na Série A de 2013.'
  },
  {
    id: 'juan-olivera',
    name: 'Juan Olivera',
    fullName: 'Juan Manuel Olivera',
    aliases: ['Olivera', 'Juan Manuel Olivera'],
    positions: ['ATA'],
    decades: ['2010s'],
    yearsLabel: '2013',
    tags: ['serie_a_2012_2013', 'estrangeiro'],
    popularity: 31,
    note: 'Centroavante uruguaio que defendeu o Náutico no Brasileirão de 2013.'
  },
  {
    id: 'tiago-real',
    name: 'Tiago Real',
    aliases: ['Thiago Real'],
    positions: ['MEI'],
    decades: ['2010s'],
    yearsLabel: '2013',
    tags: ['serie_a_2012_2013'],
    popularity: 23,
    note: 'Meia titular do Náutico durante a Série A de 2013.'
  },
  {
    id: 'pedro-carmona',
    name: 'Pedro Carmona',
    aliases: ['Carmona'],
    positions: ['MEI'],
    decades: ['2010s'],
    yearsLabel: '2014–2015',
    tags: [],
    popularity: 34,
    note: 'Meia de bola parada marcante nas temporadas de 2014 e 2015.'
  },
  {
    id: 'jhonnatan',
    name: 'Jhonnatan',
    aliases: ['Jhonatan', 'Jonatan'],
    positions: ['VOL', 'MEI'],
    decades: ['2010s', '2020s'],
    yearsLabel: '2018–2020',
    tags: ['campeao_pe_2018', 'campeao_serie_c_2019'],
    popularity: 28,
    note: 'Volante titular na final do título da Série C de 2019 e campeão PE 2018.'
  },
  {
    id: 'matheus-trindade',
    name: 'Matheus Trindade',
    aliases: ['Trindade'],
    positions: ['VOL'],
    decades: ['2020s'],
    yearsLabel: '2020–2021',
    tags: ['bicampeao_2021_2022'],
    popularity: 33,
    note: 'Volante campeão pernambucano em 2021 e destaque na Série B.'
  },
  {
    id: 'pedro-vitor',
    name: 'Pedro Vitor',
    aliases: [],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2022',
    tags: ['bicampeao_2021_2022'],
    popularity: 26,
    note: 'Ponta que atuou na decisão do título pernambucano de 2022.'
  },
  {
    id: 'jael',
    name: 'Jael',
    aliases: ['Jael o Cruel'],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2023',
    tags: [],
    popularity: 55,
    note: 'Centroavante ("O Cruel") que vestiu a camisa alvirrubra em 2023.'
  },
  {
    id: 'gustavo-maia',
    name: 'Gustavo Maia',
    aliases: [],
    positions: ['ATA'],
    decades: ['2020s'],
    yearsLabel: '2024',
    tags: ['elenco_2024_2026'],
    popularity: 43,
    note: 'Atacante destaque do Náutico durante a Série C de 2024.'
  },
  {
    id: 'rafael-vaz',
    name: 'Rafael Vaz',
    aliases: [],
    positions: ['ZAG'],
    decades: ['2020s'],
    yearsLabel: '2024',
    tags: ['elenco_2024_2026'],
    popularity: 41,
    note: 'Zagueiro experiente que atuou pelo Náutico na temporada de 2024.'
  }
];

function normKey(s?: string): string {
  if (!s) return '';
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildUnifiedPlayers(): NauticoPlayer[] {
  const unified: NauticoPlayer[] = CURATED_NAUTICO_PLAYERS.map((p) => ({
    ...p,
    aliases: [...p.aliases],
    positions: [...p.positions],
    decades: [...p.decades],
    tags: [...p.tags]
  }));

  for (const wikiPlayer of GENERATED_WIKI_PLAYERS) {
    const wName = normKey(wikiPlayer.name);
    const wFull = normKey(wikiPlayer.fullName);
    const wAliases = wikiPlayer.aliases.map(normKey).filter(Boolean);

    // Procura se já existe na lista curada (ou já mesclada)
    const existing = unified.find((cur) => {
      const cName = normKey(cur.name);
      const cFull = normKey(cur.fullName);
      const cAliases = cur.aliases.map(normKey).filter(Boolean);

      if (wFull && cFull && wFull === cFull) return true;
      if (wFull && (wFull === cName || cAliases.includes(wFull))) return true;
      if (cFull && (cFull === wName || wAliases.includes(cFull))) return true;

      const sameShortName =
        wName === cName ||
        cAliases.includes(wName) ||
        wAliases.includes(cName);

      if (!sameShortName) return false;

      // Para nomes curtos iguais, exige coincidência de década ou posição para não fundir homônimos de épocas diferentes
      const sharesDecade = wikiPlayer.decades.some((d) =>
        cur.decades.includes(d)
      );
      const sharesPos = wikiPlayer.positions.some((pos) =>
        cur.positions.includes(pos)
      );
      return sharesDecade && sharesPos;
    });

    if (existing) {
      if (!existing.fullName && wikiPlayer.fullName) {
        existing.fullName = wikiPlayer.fullName;
      }
      const aliasNorms = new Set([
        normKey(existing.name),
        ...existing.aliases.map(normKey)
      ]);
      for (const cand of [wikiPlayer.name, ...wikiPlayer.aliases]) {
        const nk = normKey(cand);
        if (nk && !aliasNorms.has(nk)) {
          existing.aliases.push(cand);
          aliasNorms.add(nk);
        }
      }
      for (const pos of wikiPlayer.positions) {
        if (!existing.positions.includes(pos)) existing.positions.push(pos);
      }
      for (const dec of wikiPlayer.decades) {
        if (!existing.decades.includes(dec)) existing.decades.push(dec);
      }
      for (const tag of wikiPlayer.tags) {
        if (!existing.tags.includes(tag)) existing.tags.push(tag);
      }
    } else {
      unified.push({
        id: wikiPlayer.id,
        name: wikiPlayer.name,
        fullName: wikiPlayer.fullName,
        aliases: wikiPlayer.aliases,
        positions: wikiPlayer.positions,
        decades: wikiPlayer.decades,
        yearsLabel: wikiPlayer.yearsLabel,
        tags: wikiPlayer.tags,
        popularity: wikiPlayer.popularity,
        note: wikiPlayer.note
      });
    }
  }

  return unified;
}

export const NAUTICO_PLAYERS: NauticoPlayer[] = buildUnifiedPlayers();

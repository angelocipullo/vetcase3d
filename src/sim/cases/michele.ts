import { bloodGasRows, row, txt } from '../results';
import { SimCase } from '../types';

/**
 * MEMI — gatta europea, femmina intera, 3 anni, 4,2 kg.
 * Caso INTERAMENTE GENERATO a scopo didattico (nessuna documentazione reale):
 * infezione progressiva da FeLV con anemia non rigenerativa grave.
 * Più semplice di Giusy: niente pompa né terapia intensiva; il nucleo è riconoscere l'anemia,
 * capire che non è rigenerativa, interpretare il test FeLV, trasfondere in sicurezza e gestire
 * l'infezione (isolamento, conviventi, prognosi). Vedi docs/michele.md.
 */

const KG = 4.2;

export const MEMI: SimCase = {
  id: 'michele',
  title: 'Gatta abbattuta che non mangia da giorni',
  difficulty: 1,
  generated: true,
  arrival: '2026-09-03T10:20:00',
  patient: { name: 'Memi', species: 'gatto', breed: 'Europea', sex: 'Femmina intera', age: '3 anni', kg: KG, coat: 'tricolore (bianco, rosso e nero)' },
  complaint: 'da circa cinque giorni è abbattuta, mangia pochissimo e dorme tutto il giorno. Il proprietario ha notato che “ha la bocca pallida” e che respira veloce.',
  cast: {
    owner: { name: 'Proprietario', sprite: { kind: 'human', skin: '#e0ac86', hair: '#1f1f1f', hairStyle: 'short', clothes: '#1c7ed6' } },
    patient: { kind: 'cat', fur: '#f7f1e8', dark: '#2b2523', patch: '#e8913a', eyes: '#fcc419', muzzle: '#ffffff' },
  },
  disease: { kg: KG, aldo: 0, hrBase: 235, rrBase: 42 },
  initialPhys: {
    k: 4.0, na: 152, cl: 120, hco3: 20, pco2: 32, ph: 7.42, glu: 130, lact: 3.1, sbp: 125, hr: 230, rr: 44, temp: 39.6, vomiting: false,
  },
  vitals: {
    temp: 39.6,
    hr: 230,
    hrRange: [140, 220],
    rr: 44,
    mucose: 'pallide',
    trcSec: 2,
    loc: 'vigile',
    locDescription:
      'Memi è accucciata nel trasportino, ma quando la chiami alza subito la testa, ti segue con lo sguardo e reagisce normalmente quando la tocchi. È solo molto stanca.',
    sbp: 125,
  },

  stages: [
    {
      kind: 'narrative',
      id: 'arrivo',
      phase: 'Triage',
      title: 'Arrivo in Pronto Soccorso',
      body:
        'Giovedì 3 settembre, ore 10:20. Un ragazzo appoggia sul bancone un trasportino. Dentro c’è Memi, gatta europea tricolore, femmina non sterilizzata di 3 anni.\n\n«Da quasi una settimana è giù, mangia pochissimo e dorme sempre. Stamattina gli ho guardato la bocca ed è bianca. E respira veloce anche da fermo.»',
      bullets: ['Caso più semplice: concentrati sull’inquadramento.', 'Ragiona con calma su ogni scelta.'],
      cta: 'Prendi in carico Memi',
    },
    {
      kind: 'quiz',
      id: 'primo',
      phase: 'Triage',
      title: 'Prima mossa',
      question: 'Memi respira veloce e ha la bocca pallida. Cosa fai per prima cosa?',
      points: 10,
      options: [
        { id: 'a', text: 'Esegui anamnesi ed EOG', bold: true, score: 1, feedback: 'Corretto: respira, vie aeree libere, nessun arresto. Un gatto anemico decompensa facilmente con lo stress: manipolazione minima.' },
        { id: 'b', text: 'La immobilizzo e faccio subito un prelievo dalla giugulare', score: 0.3, feedback: 'Il prelievo servirà, ma prima anamnesi ed esame obiettivo. Un contenimento energico può farla collassare.' },
        { id: 'c', text: 'Radiografia del torace immediata in decubito dorsale', score: 0, feedback: 'Il decubito dorsale in un gatto dispnoico e anemico è pericoloso; e non è la prima cosa da fare.' },
        { id: 'd', text: 'Antibiotico e la rimando a casa', score: 0, feedback: 'Mucose pallide e tachipnea a riposo vanno inquadrate subito.' },
      ],
      explanation: 'Mucose pallide + tachipnea a riposo = possibile anemia grave: in questo paziente lo stress può bastare a scompensarlo.',
    },
    {
      kind: 'interview',
      id: 'anamnesi',
      phase: 'Anamnesi',
      title: 'Anamnesi con il proprietario',
      intro: 'Puoi fare 9 domande. Pensa a cosa può causare un’anemia in una gatta giovane che esce.',
      budget: 9,
      points: 20,
      questions: [
        // 9 giuste
        { id: 'esordio', topic: 'Decorso', weight: 'key', source: 'generato', q: 'Da quanto tempo la vede così? È peggiorato in fretta?', a: 'Da una settimana circa, ma già da un mese era più pigra e dimagrita.' },
        { id: 'lotte', topic: 'Contatti e lotte', weight: 'key', source: 'generato', q: 'Litiga con altri gatti? Torna con morsi o graffi?', a: 'Sì, sta fuori anche la notte e torna spesso con graffi e morsi: si picchia con i gatti del quartiere.' },
        { id: 'vaccini', topic: 'Vaccinazioni e test', weight: 'key', source: 'generato', q: 'È vaccinata? Ha mai fatto il test per FIV e FeLV?', a: 'L’abbiamo presa per strada da piccola. Mai vaccinata e mai fatto test.' },
        { id: 'conviventi', topic: 'Conviventi', weight: 'key', source: 'generato', q: 'Ci sono altri gatti in casa? Condividono ciotole e lettiera?', a: 'Sì, c’è Bianca, una gatta di 8 anni che non esce mai. Mangiano dalla stessa ciotola e usano la stessa lettiera.' },
        { id: 'terapie', topic: 'Terapie', weight: 'key', source: 'generato', q: 'Sta prendendo farmaci o integratori?', a: 'No, niente.' },
        { id: 'allergie', topic: 'Allergie', weight: 'key', source: 'generato', q: 'Ha allergie note a farmaci o alimenti?', a: 'No, che io sappia.' },
        { id: 'pasto', topic: 'Ultimo pasto', weight: 'key', source: 'generato', q: 'Quando ha mangiato l’ultima volta e quanto?', a: 'Ieri sera qualche crocchetta, poi niente.' },
        { id: 'diarrea', topic: 'Feci e vomito', weight: 'key', source: 'generato', q: 'Ha diarrea, vomito o feci nere?', a: 'No, feci normali e niente vomito.' },
        { id: 'pupd', topic: 'Sete e urine', weight: 'key', source: 'generato', q: 'Beve più del solito? Di che colore sono le urine?', a: 'Beve come sempre, l’urina nella lettiera mi sembra normale, non scura.' },
        // 4 consigliate
        { id: 'antiparassitari', topic: 'Antiparassitari', weight: 'useful', source: 'generato', q: 'Fa gli antiparassitari? Le ha visto pulci o zecche?', a: 'L’ultimo antipulci è di un anno fa. In estate le ho visto qualche pulce.' },
        { id: 'traumi', topic: 'Traumi e sanguinamenti', weight: 'useful', source: 'generato', q: 'Ha avuto ferite che sanguinavano o traumi?', a: 'Solo i soliti graffi dalle lotte, niente di grave.' },
        { id: 'remota', topic: 'Anamnesi remota', weight: 'useful', source: 'generato', q: 'Ha avuto malattie in passato?', a: 'L’anno scorso un ascesso sul collo, curato con l’antibiotico. Per il resto niente.' },
        { id: 'bocca', topic: 'Cavo orale', weight: 'useful', source: 'generato', q: 'Ha la bocca arrossata, alito cattivo o fatica a masticare?', a: 'Ha un po’ di alito cattivo, ma quando ha fame mastica le crocchette senza problemi.' },
        // 7 sbagliate
        { id: 'nome', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Perché l’avete chiamata Memi?', a: 'È il soprannome di mia nonna, ha lo stesso caratterino!' },
        { id: 'lettiera', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Che marca di lettiera usate?', a: 'Quella agglomerante del supermercato.' },
        { id: 'tiragraffi', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Ha un tiragraffi in casa?', a: 'Sì, ma preferisce il divano…' },
        { id: 'erba', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Le piace l’erba gatta?', a: 'Moltissimo, ci si rotola dentro.' },
        { id: 'braccio', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Sta volentieri in braccio?', a: 'Solo quando decide lei!' },
        { id: 'chip', topic: '—', weight: 'irrelevant', source: 'generato', q: 'Ha il microchip?', a: 'No, non l’abbiamo mai fatto.' },
        { id: 'spazzola', topic: '—', weight: 'irrelevant', source: 'generato', q: 'La spazzolate ogni tanto?', a: 'Raramente, ha il pelo corto.' },
      ],
    },
    {
      kind: 'vitals',
      id: 'ps',
      phase: 'Scheda PS',
      title: 'Parametri base di Pronto Soccorso',
      intro: 'Compila la scheda di PS con le prove pratiche. Manipolala con calma.',
      required: ['temp', 'polso', 'resp', 'mucose', 'trc', 'loc'],
      optional: ['pa'],
      points: 20,
    },
    {
      kind: 'quiz',
      id: 'sospetto',
      phase: 'Ragionamento',
      title: 'Che cosa stai vedendo?',
      context: 'Mucose pallide, tachicardia, tachipnea a riposo, febbre lieve. Gatta giovane, intera, che esce e litiga, mai vaccinata né testata.',
      question: 'Qual è il problema principale da confermare subito?',
      points: 10,
      options: [
        { id: 'a', text: 'Anemia grave', score: 1, feedback: 'Esatto: mucose pallide con tachicardia e tachipnea compensatorie. Serve l’ematocrito subito.' },
        { id: 'b', text: 'Shock ipovolemico', score: 0.3, feedback: 'Anche lo shock dà pallore, ma TRC e pressione sono conservati e non c’è stata perdita di liquidi.' },
        { id: 'c', text: 'Edema polmonare cardiogeno', score: 0.1, feedback: 'La tachipnea qui compensa la scarsa ossigenazione da anemia; non ci sono segni cardiaci.' },
        { id: 'd', text: 'Ittero emolitico', score: 0, feedback: 'Le mucose sono pallide, non gialle, e le urine non sono scure.' },
      ],
      explanation: 'Anemia nel gatto giovane che esce: pensa a FeLV/FIV (lotte, nessuna vaccinazione) e a Mycoplasma haemofelis (pulci, lotte). La prima domanda è: rigenerativa o no?',
    },
    {
      kind: 'orders',
      id: 'lab',
      phase: 'Esami',
      title: 'Esami di laboratorio e diagnostica',
      intro: 'Scegli gli esami che rispondono alle domande: quanto è anemico? È rigenerativa? Perché?',
      groups: [
        { title: 'Laboratorio', exams: ['emocromo', 'fivfelv', 'biochimico', 'urine', 'emogas', 'coagulazione', 'gruppo'] },
        { title: 'Esami aggiuntivi', exams: ['ecofast', 'rx', 'ecografia', 'pa', 'ecg', 'endoscopia', 'tc'] },
      ],
      relevance: {
        emocromo: { rel: 'essential', why: 'Ematocrito, reticolociti e indici: è l’esame chiave.' },
        fivfelv: { rel: 'essential', why: 'In una gatta che esce, non vaccinata e anemica è obbligatorio.' },
        biochimico: { rel: 'useful', why: 'Esclude IRC (anemia non rigenerativa) ed emolisi (bilirubina).' },
        gruppo: { rel: 'useful', why: 'Con un ematocrito così basso servirà una trasfusione: tipizzare subito fa risparmiare tempo.' },
        rx: { rel: 'useful', why: 'Cerca un linfoma mediastinico, frequente nei giovani gatti FeLV positivi.' },
        ecografia: { rel: 'useful', why: 'Cerca linfoma addominale e organomegalie.' },
        urine: { rel: 'neutral', why: 'Utile ma non prioritaria: le urine non sono scure.' },
        emogas: { rel: 'neutral', why: 'Non cambia la gestione in questo momento.' },
        coagulazione: { rel: 'neutral', why: 'Nessun segno emorragico.' },
        ecofast: { rel: 'neutral', why: 'Nessun trauma né sospetto di emorragia cavitaria.' },
        pa: { rel: 'neutral', why: 'Perfusione clinicamente conservata.' },
        ecg: { rel: 'neutral', why: 'Ritmo regolare, tachicardia sinusale compensatoria.' },
        endoscopia: { rel: 'inappropriate', why: 'Nessuna indicazione e richiede anestesia in un paziente gravemente anemico.' },
        tc: { rel: 'inappropriate', why: 'Anestesia in un gatto con ematocrito all’11%: no.' },
      },
      forced: ['emocromo', 'fivfelv'],
      points: 20,
    },
    {
      kind: 'quiz',
      id: 'rigenerativa',
      phase: 'Ragionamento',
      title: 'Leggi l’emocromo',
      context: 'HCT 11,5% · reticolociti 8 K/µL · MCV 58 fL (↑) · leucociti 3,1 K/µL (↓) · bilirubina nella norma.',
      question: 'Come classifichi questa anemia?',
      points: 15,
      options: [
        { id: 'a', text: 'Non rigenerativa, di origine midollare', score: 1, feedback: 'Corretto: con un HCT così basso i reticolociti dovrebbero essere ben sopra 50 K/µL. Macrocitosi senza reticolocitosi e leucopenia indicano un danno al midollo, tipico della FeLV.' },
        { id: 'b', text: 'Rigenerativa da emolisi (es. Mycoplasma)', score: 0.2, feedback: 'L’emolisi dà reticolocitosi e spesso bilirubina alta: qui mancano entrambe. Il Mycoplasma va comunque considerato come concausa.' },
        { id: 'c', text: 'Rigenerativa da perdita di sangue', score: 0, feedback: 'Nessuna perdita evidente e nessuna risposta midollare.' },
        { id: 'd', text: 'Ferro-carenziale', score: 0, feedback: 'La carenza di ferro dà microcitosi, non macrocitosi.' },
      ],
      explanation: 'Macrocitosi senza reticolocitosi è un segnale classico della FeLV (displasia midollare). Altre cause di anemia non rigenerativa: IRC, infiammazione cronica, neoplasie midollari, aplasia pura della serie rossa.',
    },
    {
      kind: 'quiz',
      id: 'felv',
      phase: 'Diagnosi',
      title: 'Il test rapido',
      context: 'SNAP FIV/FeLV: antigene FeLV p27 POSITIVO, anticorpi FIV negativi.',
      question: 'Come interpreti il risultato?',
      points: 15,
      options: [
        { id: 'a', text: 'Antigenemia FeLV: in un gatto con questi segni è probabile un’infezione progressiva, da confermare (PCR provirale o ripetizione)', score: 1, feedback: 'Corretto. Il p27 indica virus circolante; con anemia non rigenerativa e leucopenia l’infezione progressiva è molto probabile. La conferma serve per la prognosi e per i conviventi.' },
        { id: 'b', text: 'Diagnosi definitiva di leucemia (tumore del sangue)', score: 0.1, feedback: 'FeLV è il virus, non la diagnosi di leucemia: la gatta può sviluppare linfoma o leucemia, ma il test non lo dice.' },
        { id: 'c', text: 'Probabile falso positivo: la gatta è giovane', score: 0, feedback: 'I falsi positivi esistono, soprattutto in gatti sani di popolazioni a bassa prevalenza; qui il sospetto clinico è alto.' },
        { id: 'd', text: 'Significa che è stata vaccinata contro FeLV', score: 0, feedback: 'Il vaccino non positivizza il test per l’antigene p27, e Memi non è mai stata vaccinata.' },
      ],
      explanation: 'Esiti dell’infezione da FeLV: abortiva, regressiva (provirus integrato, antigene negativo) e progressiva (antigene e provirus positivi, prognosi peggiore: anemia, linfoma, immunodepressione).',
    },
    {
      kind: 'quiz',
      id: 'trasfusione',
      phase: 'Terapia',
      title: 'Serve sangue',
      context: 'HCT 11,5%, tachipnea e tachicardia a riposo. Indicata una trasfusione di sangue intero.',
      question: 'Cosa è indispensabile fare prima di trasfondere un gatto, anche alla prima trasfusione?',
      points: 15,
      options: [
        { id: 'a', text: 'Tipizzare il gruppo sanguigno (A/B/AB) e fare il crossmatch', score: 1, feedback: 'Esatto: i gatti hanno alloanticorpi naturali. Un gatto di gruppo B che riceve sangue A può avere una reazione emolitica mortale già alla prima trasfusione.' },
        { id: 'b', text: 'Niente: alla prima trasfusione non servono test', score: 0, feedback: 'Vale (con riserve) nel cane, NON nel gatto: gli anticorpi anti-A dei gatti B sono naturali e potenti.' },
        { id: 'c', text: 'Desametasone per prevenire reazioni', score: 0, feedback: 'Non previene le reazioni emolitiche e immunodeprime un gatto già FeLV positivo.' },
        { id: 'd', text: 'Integrare ferro per bocca e aspettare', score: 0, feedback: 'Non c’è carenza di ferro e il midollo non risponde: Memi ha bisogno di ossigeno adesso.' },
      ],
      after: [
        { kind: 'flag', flag: 'transfused' },
        { kind: 'therapy', text: 'Trasfusione di sangue intero, gruppo A compatibile al crossmatch, 10 ml/kg' },
      ],
      explanation: 'Memi è di gruppo A: riceve 10 ml/kg di sangue intero A compatibile al crossmatch. Dopo la trasfusione l’HCT sale al 19% e la tachipnea si risolve.',
    },
    {
      kind: 'quiz',
      id: 'gestione',
      phase: 'Terapia',
      title: 'Piano di gestione',
      question: 'Cosa consigli al proprietario? (seleziona tutte le scelte corrette)',
      multi: true,
      points: 20,
      options: [
        { id: 'isolare', text: 'Tenerla in casa e separata da Bianca (ciotole e lettiere separate)', score: 1, feedback: 'La FeLV si trasmette con saliva e contatto stretto (ciotole, grooming).' },
        { id: 'testare', text: 'Testare Bianca per FeLV e FIV', score: 1, feedback: 'La convivente è esposta da tempo.' },
        { id: 'vaccinare', text: 'Se Bianca è negativa, vaccinarla contro la FeLV', score: 1, feedback: 'Protegge la convivente, anche se non al 100%: resta importante separarli.' },
        { id: 'castrare', text: 'Sterilizzazione (quando stabile) e vita in casa', score: 1, feedback: 'Riduce vagabondaggio e lotte, quindi la trasmissione ad altri gatti e nuove infezioni; evita gravidanze, perché la FeLV passa anche ai gattini.' },
        { id: 'myco', text: 'Doxiciclina in attesa della PCR per Mycoplasma', score: 1, feedback: 'Ragionevole: i micoplasmi emotropi sono frequenti negli anemici FeLV positivi e peggiorano l’anemia.' },
        { id: 'eutanasia', text: 'Proporre subito l’eutanasia: con la FeLV non c’è nulla da fare', score: 0, feedback: 'No: molti gatti FeLV positivi vivono mesi o anni con buona qualità di vita. Si decide in base al decorso.' },
        { id: 'vaccinoMemi', text: 'Vaccinare Memi contro la FeLV', score: 0, feedback: 'Inutile in un gatto già infetto.' },
        { id: 'cortisone', text: 'Prednisolone ad alte dosi a lungo termine', score: 0, feedback: 'Senza una componente immunomediata dimostrata, immunodeprime un gatto già immunodepresso.' },
      ],
      explanation: 'La gestione del gatto FeLV positivo si basa su: controlli ogni 6 mesi, prevenzione delle infezioni secondarie, trattamento tempestivo delle complicazioni e tutela degli altri gatti.',
    },
    { kind: 'debrief', id: 'debrief', phase: 'Debriefing', title: 'Debriefing' },
  ],

  results: {
    emocromo: (ctx) => {
      const hct = ctx.flags.transfused ? 19.2 : 11.5;
      return {
        title: 'Emocromo + reticolociti',
        source: 'generato',
        rows: [
          row('Eritrociti', ctx.flags.transfused ? 3.9 : 2.4, 'M/µL', 6.54, 12.2),
          row('Ematocrito', hct, '%', 30.3, 52.3),
          row('Emoglobina', ctx.flags.transfused ? 6.4 : 3.9, 'g/dL', 9.8, 16.2),
          row('MCV', 58.1, 'fL', 35.9, 53.1),
          row('MCHC', 33.4, 'g/dL', 28.1, 35.8),
          row('Reticolociti', 8.2, 'K/µL', 3, 50),
          row('Leucociti', 3.1, 'K/µL', 2.87, 17.02),
          row('Neutrofili', 1.6, 'K/µL', 2.3, 10.29),
          row('Linfociti', 0.88, 'K/µL', 0.92, 6.88),
          row('Piastrine', 142, 'K/µL', 151, 600),
        ],
        conclusion: 'Anemia grave macrocitica non rigenerativa, neutropenia e lieve trombocitopenia. Allo striscio: rari megaloblasti, nessun parassita eritrocitario visibile, nessuno sferocito.',
      };
    },
    fivfelv: () => ({
      title: 'Test rapido FIV/FeLV (SNAP)',
      source: 'generato',
      rows: [txt('FeLV antigene p27', 'POSITIVO', '', false, true), txt('FIV anticorpi', 'negativo')],
      conclusion: 'Antigenemia FeLV. Consigliata conferma con PCR provirale su sangue intero.',
    }),
    biochimico: () => ({
      title: 'Profilo biochimico',
      source: 'generato',
      rows: [
        row('Azotemia', 28, 'mg/dL', 20, 30),
        row('Creatinina', 1.3, 'mg/dL', null, 1.8),
        row('Glucosio', 130, 'mg/dL', 70, 150),
        row('ALT (GPT)', 88, 'U/L', null, 50),
        row('Bilirubina', 0.3, 'mg/dL', 0.15, 0.5),
        row('Proteine totali', 8.1, 'g/dL', 5.8, 7.8),
        row('Albumina', 2.7, 'g/dL', 2.1, 3.3),
        row('Fosforo', 5.2, 'mg/dL', 4.5, 8.1),
      ],
      conclusion: 'Funzione renale nella norma; lieve aumento di ALT (ipossia epatica); bilirubina normale (nessuna emolisi significativa); lieve iperproteinemia (globuline).',
    }),
    gruppo: () => ({
      title: 'Gruppo sanguigno e crossmatch',
      source: 'generato',
      rows: [txt('Gruppo AB', 'A'), txt('Crossmatch maggiore con donatore A', 'compatibile'), txt('Crossmatch minore', 'compatibile')],
      conclusion: 'Donatore di gruppo A compatibile.',
    }),
    emogas: (ctx) => ({ title: 'Emogas venoso + elettroliti', source: 'generato', rows: bloodGasRows(ctx.phys) }),
    urine: () => ({
      title: 'Esame urine (cistocentesi)',
      source: 'generato',
      rows: [txt('Peso specifico', '1042'), txt('pH', '6.5'), txt('Proteine', 'tracce'), txt('Bilirubina', 'assente'), txt('Sangue/emoglobina', 'assente'), txt('Sedimento', 'inattivo')],
      conclusion: 'Urine concentrate, nessuna emoglobinuria né bilirubinuria.',
    }),
    rx: () => ({ title: 'RX torace', source: 'generato', text: 'Nessuna massa mediastinica craniale. Silhouette cardiaca nei limiti. Parenchima polmonare normale.', conclusion: 'Nessun segno di linfoma mediastinico.' }),
    ecografia: () => ({
      title: 'Ecografia addominale',
      source: 'generato',
      text: 'Milza lievemente aumentata di volume con ecostruttura omogenea. Linfonodi mesenterici nei limiti. Reni e fegato senza alterazioni. Nessuna massa.',
      conclusion: 'Lieve splenomegalia aspecifica (emopoiesi extramidollare/reattiva). Nessun segno di linfoma.',
    }),
    pa: (ctx) => ({ title: 'Pressione arteriosa (Doppler)', source: 'generato', rows: [row('PA sistolica', ctx.phys.sbp, 'mmHg', null, 160, false, 0)], conclusion: 'Nei limiti.' }),
    ecg: (ctx) => ({ title: 'ECG', source: 'generato', text: `Tachicardia sinusale ${Math.round(ctx.phys.hr)} bpm, nessuna aritmia.`, conclusion: 'Tachicardia sinusale compensatoria.' }),
    ecofast: () => ({ title: 'Eco-FAST', source: 'generato', text: 'Nessun liquido libero addominale o pleurico.', conclusion: 'Negativo.' }),
    coagulazione: () => ({ title: 'Coagulazione', source: 'generato', rows: [row('PT', 10.8, 's', 8, 15), row('aPTT', 15.1, 's', 10, 25)], conclusion: 'Nella norma.' }),
  },
  refuse: {
    tc: () => 'anestesia controindicata: ematocrito all’11%.',
    endoscopia: () => 'anestesia controindicata: ematocrito all’11%.',
  },

  observation: (ctx) =>
    ctx.flags.transfused
      ? ['Mucose rosa pallido dopo la trasfusione', 'Respiro tranquillo, più reattiva', 'Mantello opaco, lieve dimagrimento']
      : ['Mucose molto pallide', 'Respiro rapido anche a riposo', 'Abbattuta, si muove poco', 'Mantello opaco, lieve dimagrimento'],
  realCase: [],
  finalDiagnosis: 'Infezione progressiva da FeLV con anemia grave non rigenerativa (macrocitica)',
  diagnosisPoints: 20,
  diagnosisOptions: [
    { id: 'felv', text: 'Infezione progressiva da FeLV con anemia grave non rigenerativa', score: 1, feedback: 'Antigene FeLV positivo, anemia macrocitica senza reticolocitosi, neutropenia: soppressione midollare da FeLV.' },
    { id: 'myco', text: 'Micoplasmosi emotropa (Mycoplasma haemofelis)', score: 0.2, feedback: 'Darebbe un’anemia emolitica rigenerativa; qui i reticolociti sono bassi. Può essere una concausa, da escludere con la PCR.' },
    { id: 'fiv', text: 'Infezione da FIV', score: 0, feedback: 'Gli anticorpi FIV sono negativi.' },
    { id: 'linfoma', text: 'Linfoma mediastinico', score: 0.2, feedback: 'Complicazione frequente della FeLV, ma RX ed ecografia non mostrano masse.' },
    { id: 'irc', text: 'Anemia da malattia renale cronica', score: 0, feedback: 'Azotemia e creatinina sono nella norma e le urine sono concentrate.' },
    { id: 'imha', text: 'Anemia emolitica immunomediata', score: 0.1, feedback: 'Sarebbe rigenerativa, con sferociti o autoagglutinazione: non presenti.' },
  ],
  teaching: [
    'Mucose pallide + tachicardia + tachipnea a riposo: misura subito l’ematocrito, maneggiando il gatto con delicatezza.',
    'Prima domanda di fronte a un’anemia: è rigenerativa? Guarda i reticolociti.',
    'Macrocitosi senza reticolocitosi nel gatto = pensa alla FeLV.',
    'Il test p27 positivo indica antigenemia: conferma con PCR, soprattutto se il sospetto clinico è basso.',
    'Nel gatto il gruppo sanguigno si tipizza SEMPRE prima della trasfusione, anche la prima volta.',
    'Gatto FeLV positivo: tenerlo in casa, separarlo dai conviventi, testarli e vaccinare i negativi.',
  ],
};

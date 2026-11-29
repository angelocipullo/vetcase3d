/**
 * Bibliografia dei casi: fonti dei parametri clinici, dei farmaci, delle terapie e dei protocolli.
 * Mostrata dal tasto (f) accanto alle schede informative e nel debriefing.
 */

export interface BibSection {
  title: string;
  refs: string[];
}

/** Fonti comuni a tutti i casi: parametri vitali, esame clinico, fluidi, emergenza. */
export const BIB_GENERAL: BibSection = {
  title: 'Parametri vitali, esame clinico e medicina d’urgenza (tutti i casi)',
  refs: [
    'Ettinger SJ, Feldman EC, Côté E (a cura di). Textbook of Veterinary Internal Medicine, 8ª ed. Elsevier, 2017.',
    'Silverstein DC, Hopper K (a cura di). Small Animal Critical Care Medicine, 2ª ed. Elsevier, 2015.',
    'DiBartola SP (a cura di). Fluid, Electrolyte, and Acid-Base Disorders in Small Animal Practice, 4ª ed. Elsevier, 2012.',
    'Acierno MJ, Brown S, Coleman AE, et al. ACVIM consensus statement: guidelines for the identification, evaluation, and management of systemic hypertension in dogs and cats. J Vet Intern Med 2018;32(6):1803-1822.',
  ],
};

export const BIB_ALESSANDRO: BibSection[] = [
  {
    title: 'FeLV e FIV: test, interpretazione e gestione',
    refs: [
      'Little S, Levy J, Hartmann K, et al. 2020 AAFP Feline Retrovirus Testing and Management Guidelines. J Feline Med Surg 2020;22(1):5-30.',
      'Hofmann-Lehmann R, Hartmann K. Feline leukaemia virus infection: a practical approach to diagnosis. J Feline Med Surg 2020;22(9):831-846.',
    ],
  },
  {
    title: 'Trasfusione nel gatto: gruppo sanguigno e crossmatch',
    refs: [
      'Taylor S, Spada E, Callan MB, et al. 2021 ISFM Consensus Guidelines on the Collection and Administration of Blood and Blood Products in Cats. J Feline Med Surg 2021;23(5):410-432.',
    ],
  },
  {
    title: 'Micoplasmi emotropi e doxiciclina',
    refs: [
      'Tasker S, Hofmann-Lehmann R, Belák S, et al. Haemoplasmosis in cats: European guidelines from the ABCD on prevention and management. J Feline Med Surg 2018;20(3):256-261.',
    ],
  },
];

export const BIB_RAFFAELE: BibSection[] = [
  {
    title: 'Ipokaliemia, integrazione di KCl e scala di Greco',
    refs: [
      'DiBartola SP, de Morais HA. Disorders of potassium: hypokalemia and hyperkalemia. In: DiBartola SP (a cura di). Fluid, Electrolyte, and Acid-Base Disorders in Small Animal Practice, 4ª ed. Elsevier, 2012.',
      'Cook A. Evaluation and management of the hypokalemic patient. Today’s Veterinary Practice.',
    ],
  },
  {
    title: 'Iperaldosteronismo primario (sindrome di Conn) e spironolattone',
    refs: [
      'Djajadiningrat-Laanen S, Galac S, Kooistra H. Primary hyperaldosteronism: expanding the diagnostic net. J Feline Med Surg 2011;13(9):641-650.',
      'Ash RA, Harvey AM, Tasker S. Primary hyperaldosteronism in the cat: a series of 13 cases. J Feline Med Surg 2005;7(3):173-182.',
    ],
  },
  {
    title: 'Ipertensione nel gatto e amlodipina',
    refs: [
      'Taylor SS, Sparkes AH, Briscoe K, et al. ISFM Consensus Guidelines on the Diagnosis and Management of Hypertension in Cats. J Feline Med Surg 2017;19(3):288-303.',
    ],
  },
  {
    title: 'Antiemetici: maropitant',
    refs: [
      'Hickman MA, Cox SR, Mahabir S, et al. Safety, pharmacokinetics and use of the novel NK-1 receptor antagonist maropitant (Cerenia) for the prevention of emesis and motion sickness in cats. J Vet Pharmacol Ther 2008;31(3):220-229.',
    ],
  },
];

export const BIB_EMANUELE: BibSection[] = [
  {
    title: 'Anemia immunomediata: diagnosi e terapia',
    refs: [
      'Garden OA, Kidd L, Mexas AM, et al. ACVIM consensus statement on the diagnosis of immune-mediated hemolytic anemia in dogs and cats. J Vet Intern Med 2019;33(2):313-334.',
      'Swann JW, Garden OA, Fellman CL, et al. ACVIM consensus statement on the treatment of immune-mediated hemolytic anemia in dogs. J Vet Intern Med 2019;33(3):1141-1172.',
    ],
  },
  {
    title: 'Tromboprofilassi (clopidogrel)',
    refs: [
      'Goggs R, Blais MC, Brainard BM, et al. American College of Veterinary Emergency and Critical Care (ACVECC) Consensus on the Rational Use of Antithrombotics in Veterinary Critical Care (CURATIVE) guidelines: small-animal. J Vet Emerg Crit Care 2019;29(1):12-36.',
    ],
  },
  {
    title: 'Malattie trasmesse da vettori: ehrlichiosi, babesiosi, leishmaniosi',
    refs: [
      'Sainz Á, Roura X, Miró G, et al. Guideline for veterinary practitioners on canine ehrlichiosis and anaplasmosis in Europe. Parasit Vectors 2015;8:75.',
      'Solano-Gallego L, Sainz Á, Roura X, et al. A review of canine babesiosis: the European perspective. Parasit Vectors 2016;9:336.',
      'Solano-Gallego L, Miró G, Koutinas A, et al. LeishVet guidelines for the practical management of canine leishmaniosis. Parasit Vectors 2011;4:86.',
    ],
  },
  {
    title: 'Linfoma e iperplasia linfoide: diagnosi',
    refs: [
      'Vail DM, Thamm DH, Liptak JM (a cura di). Withrow & MacEwen’s Small Animal Clinical Oncology, 6ª ed. Elsevier, 2019.',
    ],
  },
  {
    title: 'Reticolociti ed emoglobina reticolocitaria',
    refs: [
      'Fry MM, Kirk CA. Reticulocyte indices in a canine model of nutritional iron deficiency. Vet Clin Pathol 2006;35(2):172-181.',
    ],
  },
  {
    title: 'Nutrizione: diete crude e diete casalinghe',
    refs: [
      'Freeman LM, Chandler ML, Hamper BA, Weeth LP. Current knowledge about the risks and benefits of raw meat-based diets for dogs and cats. J Am Vet Med Assoc 2013;243(11):1549-1558.',
    ],
  },
];

const BY_CASE: Record<string, BibSection[]> = {
  michele: BIB_ALESSANDRO,
  birillo: BIB_RAFFAELE,
  nala: BIB_EMANUELE,
};

/** Bibliografia completa del caso: prima le fonti specifiche, poi quelle comuni. */
export function bibliographyFor(caseId: string): BibSection[] {
  return [...(BY_CASE[caseId] ?? []), BIB_GENERAL];
}

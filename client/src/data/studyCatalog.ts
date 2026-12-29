export type ResultTemplateType = 'numerico' | 'cualitativo' | 'cultivo';

export interface StudyItem {
  id: string;
  name: string;
  price: number;
  template: ResultTemplateType;
}

export interface StudySubcategory {
  id: string;
  name: string;
  studies: StudyItem[];
}

export interface StudyCategory {
  id: 'sanguineos' | 'exudados' | 'urocultivos' | 'copro';
  name: string;
  subcategories: StudySubcategory[];
}

export const STUDY_CATALOG: StudyCategory[] = [
  {
    id: 'sanguineos',
    name: 'Estudios Sanguíneos',
    subcategories: [
      {
        id: 'hematologia',
        name: 'Hematología y Coagulación',
        studies: [
          { id: 'bh', name: 'Biometría Hemática Completa', price: 180, template: 'numerico' },
          { id: 'grupo-rh', name: 'Grupo Sanguíneo y Factor Rh', price: 120, template: 'cualitativo' },
          { id: 'vsg', name: 'Velocidad de Sedimentación Globular (VSG)', price: 110, template: 'numerico' },
          { id: 'reticulocitos', name: 'Reticulocitos', price: 150, template: 'numerico' },
          { id: 'coagulacion', name: 'Tiempos de Coagulación (TP, TPT, INR)', price: 290, template: 'numerico' },
        ],
      },
      {
        id: 'quimica',
        name: 'Química Clínica',
        studies: [
          { id: 'glucosa', name: 'Glucosa en Ayuno', price: 90, template: 'numerico' },
          { id: 'qs-6', name: 'Química Sanguínea (6 elementos)', price: 280, template: 'numerico' },
          { id: 'qs-24', name: 'Química Sanguínea (24 elementos)', price: 590, template: 'numerico' },
          { id: 'lipidos', name: 'Perfil Lipídico Completo', price: 320, template: 'numerico' },
          { id: 'hepatico', name: 'Perfil Hepático', price: 420, template: 'numerico' },
          { id: 'renal', name: 'Perfil Renal (Urea, BUN, Creatinina, Ác. Úrico)', price: 310, template: 'numerico' },
          { id: 'hba1c', name: 'Hemoglobina Glicosilada (HbA1c)', price: 290, template: 'numerico' },
          { id: 'electrolitos', name: 'Electrolitos Séricos (Na, K, Cl)', price: 340, template: 'numerico' },
          { id: 'ferritina', name: 'Ferritina / Hierro Sérico', price: 360, template: 'numerico' },
          { id: 'vitamina-d', name: 'Vitamina D (25-OH)', price: 520, template: 'numerico' },
        ],
      },
      {
        id: 'hormonas',
        name: 'Hormonas e Inmunología',
        studies: [
          { id: 'tiroideo', name: 'Perfil Tiroideo Completo (TSH, T3, T4)', price: 580, template: 'numerico' },
          { id: 'hormonal-fem', name: 'Perfil Hormonal Femenino', price: 690, template: 'numerico' },
          { id: 'psa', name: 'Antígeno Prostático Específico (PSA)', price: 380, template: 'numerico' },
          { id: 'pcr', name: 'PCR Cuantitativa', price: 220, template: 'numerico' },
          { id: 'fr', name: 'Factor Reumatoide', price: 190, template: 'numerico' },
          { id: 'vdrl', name: 'VDRL / RPR', price: 160, template: 'cualitativo' },
          { id: 'vih', name: 'VIH (Prueba rápida / 4ª generación)', price: 320, template: 'cualitativo' },
          { id: 'hcg-sangre', name: 'Prueba de Embarazo en Sangre (hCG)', price: 210, template: 'cualitativo' },
          { id: 'antidoping-sangre', name: 'Antidoping en Sangre', price: 450, template: 'cualitativo' },
        ],
      },
    ],
  },
  {
    id: 'exudados',
    name: 'Exudados',
    subcategories: [
      {
        id: 'cultivos-exudado',
        name: 'Cultivos de Exudado',
        studies: [
          { id: 'ex-faringeo', name: 'Exudado Faríngeo con Antibiograma', price: 360, template: 'cultivo' },
          { id: 'ex-vaginal', name: 'Exudado Vaginal con Antibiograma', price: 380, template: 'cultivo' },
          { id: 'ex-uretral', name: 'Exudado Uretral con Antibiograma', price: 390, template: 'cultivo' },
          { id: 'ex-nasal', name: 'Exudado Nasal con Antibiograma', price: 360, template: 'cultivo' },
          { id: 'ex-otico', name: 'Exudado Ótico', price: 360, template: 'cultivo' },
          { id: 'ex-conjuntival', name: 'Exudado Conjuntival', price: 360, template: 'cultivo' },
          { id: 'ex-herida', name: 'Exudado de Herida / Absceso', price: 410, template: 'cultivo' },
          { id: 'papanicolaou', name: 'Papanicolaou / Citología Vaginal', price: 350, template: 'cualitativo' },
        ],
      },
      {
        id: 'pruebas-rapidas',
        name: 'Pruebas Rápidas Respiratorias',
        studies: [
          { id: 'influenza', name: 'Influenza A/B (Prueba Rápida)', price: 380, template: 'cualitativo' },
          { id: 'covid-ag', name: 'COVID-19 (Antígeno Nasal)', price: 290, template: 'cualitativo' },
          { id: 'strep-a', name: 'Estreptococo Grupo A', price: 280, template: 'cualitativo' },
        ],
      },
    ],
  },
  {
    id: 'urocultivos',
    name: 'Urocultivos y Orina',
    subcategories: [
      {
        id: 'orina-general',
        name: 'Análisis de Orina',
        studies: [
          { id: 'ego', name: 'Examen General de Orina (EGO)', price: 120, template: 'cualitativo' },
          { id: 'microalb', name: 'Microalbuminuria', price: 280, template: 'numerico' },
          { id: 'prot-24', name: 'Proteínas en Orina (24 h)', price: 260, template: 'numerico' },
          { id: 'dep-creat', name: 'Depuración de Creatinina (24 h)', price: 290, template: 'numerico' },
          { id: 'hcg-orina', name: 'Prueba de Embarazo en Orina', price: 110, template: 'cualitativo' },
          { id: 'antidoping-orina', name: 'Antidoping en Orina', price: 350, template: 'cualitativo' },
        ],
      },
      {
        id: 'cultivo-orina',
        name: 'Cultivos Urinarios',
        studies: [
          { id: 'urocultivo', name: 'Urocultivo con Antibiograma', price: 380, template: 'cultivo' },
          { id: 'gram-orina', name: 'Tinción de Gram en Orina', price: 160, template: 'cualitativo' },
        ],
      },
    ],
  },
  {
    id: 'copro',
    name: 'Coproparasitoscópico y Heces',
    subcategories: [
      {
        id: 'parasitologia',
        name: 'Parasitología',
        studies: [
          { id: 'copro-1', name: 'Coproparasitoscópico Simple (1 muestra)', price: 120, template: 'cualitativo' },
          { id: 'copro-3', name: 'Coproparasitoscópico Seriado (3 muestras)', price: 280, template: 'cualitativo' },
          { id: 'amiba', name: 'Amiba en Fresco', price: 150, template: 'cualitativo' },
          { id: 'graham', name: 'Búsqueda de Oxiuros (Cinta de Graham)', price: 140, template: 'cualitativo' },
        ],
      },
      {
        id: 'digestivo',
        name: 'Digestivo y Cultivos',
        studies: [
          { id: 'coprologico', name: 'Coprológico General', price: 240, template: 'cualitativo' },
          { id: 'soh', name: 'Sangre Oculta en Heces', price: 180, template: 'cualitativo' },
          { id: 'azucares-red', name: 'Azúcares Reductores', price: 150, template: 'cualitativo' },
          { id: 'rotavirus', name: 'Rotavirus / Adenovirus', price: 340, template: 'cualitativo' },
          { id: 'coprocultivo', name: 'Coprocultivo con Antibiograma', price: 420, template: 'cultivo' },
          { id: 'h-pylori', name: 'Antígeno de Helicobacter pylori en Heces', price: 390, template: 'cualitativo' },
        ],
      },
    ],
  },
];

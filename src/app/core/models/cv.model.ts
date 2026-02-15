export interface Experience {
  poste: string;
  entreprise: string;
  lieu: string;
  dateDebut: string;
  dateFin: string;
  enCours: boolean;
  description: string;
}

export interface Formation {
  diplome: string;
  etablissement: string;
  lieu: string;
  dateObtention: string;
  mention: string;
}

export interface CvData {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  ville: string;
  codePostal: string;
  pays: string;
  titreProfessionnel: string;
  resume: string;
  photoBase64: string;
  permis: string;
  experiences: Experience[];
  formations: Formation[];
  competences: string[];
  langues: string[];
  loisirs: string[];
}

export const INITIAL_CV_DATA: CvData = {
  prenom: '', nom: '', email: '', telephone: '', adresse: '',
  ville: '', codePostal: '', pays: '', titreProfessionnel: '',
  resume: '', photoBase64: '', permis: '',
  experiences: [], formations: [], competences: [], langues: [], loisirs: []
};
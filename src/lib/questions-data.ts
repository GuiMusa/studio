import { Question } from './game-types';

export const ALL_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Quelle est la capitale du Kazakhstan ?",
    options: ["Almaty", "Astana", "Tashkent", "Bichkek"],
    correctIndex: 1,
    countryName: "Kazakhstan"
  },
  {
    id: 2,
    text: "Quel pays possède le plus d'îles au monde ?",
    options: ["Indonésie", "Philippines", "Suède", "Canada"],
    correctIndex: 2,
    countryName: "Suède"
  },
  {
    id: 3,
    text: "Dans quel pays se trouve le Salar de Uyuni, le plus grand désert de sel ?",
    options: ["Chili", "Bolivie", "Argentine", "Pérou"],
    correctIndex: 1,
    countryName: "Bolivie"
  },
  {
    id: 4,
    text: "Quelle est la langue officielle du Suriname ?",
    options: ["Espagnol", "Portugais", "Français", "Néerlandais"],
    correctIndex: 3,
    countryName: "Suriname"
  },
  {
    id: 5,
    text: "Quel pays a pour emblème national le dragon du tonnerre (Druk) ?",
    options: ["Népal", "Bhoutan", "Laos", "Cambodge"],
    correctIndex: 1,
    countryName: "Bhoutan"
  },
  {
    id: 6,
    text: "Quelle est la capitale la plus haute du monde (en altitude) ?",
    options: ["Quito", "Bogota", "La Paz", "Addis-Abeba"],
    correctIndex: 2,
    countryName: "Bolivie"
  },
  {
    id: 7,
    text: "Quel pays africain n'a jamais été colonisé ?",
    options: ["Éthiopie", "Ghana", "Nigéria", "Sénégal"],
    correctIndex: 0,
    countryName: "Éthiopie"
  },
  {
    id: 8,
    text: "L'Anatolie est une région située principalement dans quel pays ?",
    options: ["Grèce", "Iran", "Turquie", "Arménie"],
    correctIndex: 2,
    countryName: "Turquie"
  },
  {
    id: 9,
    text: "Quel est le seul pays au monde dont le drapeau n'est pas rectangulaire ou carré ?",
    options: ["Suisse", "Vatican", "Népal", "Belgique"],
    correctIndex: 2,
    countryName: "Népal"
  },
  {
    id: 10,
    text: "Dans quel pays se trouve la ville de Tombouctou ?",
    options: ["Niger", "Mali", "Mauritanie", "Tchad"],
    correctIndex: 1,
    countryName: "Mali"
  },
  {
    id: 11,
    text: "Quel pays possède le plus long littoral au monde ?",
    options: ["Australie", "Russie", "Canada", "Chili"],
    correctIndex: 2,
    countryName: "Canada"
  },
  {
    id: 12,
    text: "Quelle île appartient au Danemark ?",
    options: ["Islande", "Groenland", "Madagascar", "Tasmanie"],
    correctIndex: 1,
    countryName: "Danemark"
  },
  {
    id: 13,
    text: "Dans quel pays peut-on visiter les temples d'Angkor Wat ?",
    options: ["Thaïlande", "Vietnam", "Cambodge", "Laos"],
    correctIndex: 2,
    countryName: "Cambodge"
  },
  {
    id: 14,
    text: "Quel pays est entièrement enclavé dans l'Afrique du Sud ?",
    options: ["Swaziland", "Lesotho", "Namibie", "Botswana"],
    correctIndex: 1,
    countryName: "Lesotho"
  },
  {
    id: 15,
    text: "Quelle est la monnaie officielle du Japon ?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    correctIndex: 2,
    countryName: "Japon"
  }
];

export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...ALL_QUESTIONS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

import { Question } from 'src/app/shared/models/question.model';

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'Quin és el riu més llarg del món?',
    options: ['Nil', 'Amazonas', 'Yangtzé', 'Mississippi'],
    correctAnswerIndex: 1,
  },
  {
    id: 'q2',
    text: 'Quin és el planeta més gran del sistema solar?',
    options: ['Saturn', 'Júpiter', 'Neptú', 'Mart'],
    correctAnswerIndex: 1,
  },
  {
    id: 'q3',
    text: 'Qui va pintar “La Gioconda”?',
    options: ['Picasso', 'Van Gogh', 'Leonardo da Vinci', 'Monet'],
    correctAnswerIndex: 2,
  },
  {
    id: 'q4',
    text: 'En quin any va arribar l’home a la Lluna?',
    options: ['1965', '1969', '1972', '1959'],
    correctAnswerIndex: 1,
  },
  {
    id: 'q5',
    text: 'Quin element té el símbol químic “O”?',
    options: ['Oxigen', 'Or', 'Argó', 'Osmí'],
    correctAnswerIndex: 0,
  },
  {
    id: 'q6',
    text: 'Quina ciutat és la capital del Japó?',
    options: ['Kyoto', 'Osaka', 'Tokio', 'Hiroshima'],
    correctAnswerIndex: 2,
  },
  {
    id: 'q7',
    text: 'Quin és el mamífer més gran del món?',
    options: ['Elefant africà', 'Balena blava', 'Girafa', 'Hipopòtam'],
    correctAnswerIndex: 1,
  },
  {
    id: 'q8',
    text: 'Quin instrument té 88 tecles?',
    options: ['Violí', 'Piano', 'Guitarra', 'Flauta'],
    correctAnswerIndex: 1,
  },
  {
    id: 'q9',
    text: 'Quina és la llengua més parlada al món?',
    options: ['Espanyol', 'Anglès', 'Xinès mandarí', 'Àrab'],
    correctAnswerIndex: 2,
  },
  {
    id: 'q10',
    text: 'Quina és la muntanya més alta del món?',
    options: ['K2', 'Everest', 'Mont Blanc', 'Kangchenjunga'],
    correctAnswerIndex: 1,
  }
];

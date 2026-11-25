// Logic dùng chung giữa website và máy chủ Apps Script (một nguồn duy nhất).
// `npm run gas-shared` dịch tệp này thành tmath-gas/core/shared.js (biến toàn cục TMShared).
export {
  parseVietnameseNumber, isShortAnswerCorrect, maxPoints, gradeAnswer, applySelfGrade, summarize, seededShuffle, capResponse, essayParts,
} from '../domain/grading';
export {
  QUICK_DEFAULT_POINTS, QUICK_SLOT_TYPES, quickAssessmentId, validateQuickQuiz, scaledRubric, checkFinalAnswer, asEssay,
  suggestEssay, essayState, quickSummary,
} from '../domain/quickquiz';
export { isGuessCorrect, computePoints } from '../domain/keywords';
export { composeRun, gameBankFilter, ComposeError } from '../games/engine/compose';
export { evaluate, computeRunPoints, mistakesOf, awardBadges } from '../games/engine/rules';
export { checkCells, cellsHint, measureCells } from '../games/engine/cells';
export { canGuess, checkGuess } from '../games/engine/cipher';
export { GENERATORS, generatorsFor } from '../games/engine/generators';
export { DEFAULT_PAIRS, DEFAULT_WORDS } from '../games/engine/data';
export { GAME_LEVEL_LABELS } from '../games/engine/types';
export { GAMES, defaultLessonGames } from '../games/catalog';

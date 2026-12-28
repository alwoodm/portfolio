// "u" is left out because roles like "UI Engineer" start with a "you" sound
const STARTS_WITH_VOWEL_SOUND = /^[aeio]/i;

export function getArticle(text: string) {
  return STARTS_WITH_VOWEL_SOUND.test(text.trim()) ? 'an' : 'a';
}

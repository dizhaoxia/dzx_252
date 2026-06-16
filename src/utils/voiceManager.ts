const pinyinMap: Record<string, string> = {
  'a': '啊', 'ā': '啊', 'á': '啊', 'ǎ': '啊', 'à': '啊',
  'o': '哦', 'ō': '哦', 'ó': '哦', 'ǒ': '哦', 'ò': '哦',
  'e': '额', 'ē': '额', 'é': '额', 'ě': '额', 'è': '额',
  'i': '一', 'ī': '一', 'í': '一', 'ǐ': '一', 'ì': '一',
  'u': '乌', 'ū': '乌', 'ú': '乌', 'ǔ': '乌', 'ù': '乌',
  'ü': '迂', 'ǖ': '迂', 'ǘ': '迂', 'ǚ': '迂', 'ǜ': '迂',
  'b': '波', 'p': '坡', 'm': '摸', 'f': '佛',
  'd': '得', 't': '特', 'n': '讷', 'l': '勒',
  'g': '哥', 'k': '科', 'h': '喝',
  'j': '基', 'q': '欺', 'x': '希',
  'zh': '知', 'ch': '吃', 'sh': '诗', 'r': '日',
  'z': '资', 'c': '雌', 's': '思',
  'y': '衣', 'w': '屋',
};

const zhuyinMap: Record<string, string> = {
  'ㄅ': 'ㄅ', 'ㄆ': 'ㄆ', 'ㄇ': 'ㄇ', 'ㄈ': 'ㄈ',
  'ㄉ': 'ㄉ', 'ㄊ': 'ㄊ', 'ㄋ': 'ㄋ', 'ㄌ': 'ㄌ',
  'ㄍ': 'ㄍ', 'ㄎ': 'ㄎ', 'ㄏ': 'ㄏ',
  'ㄐ': 'ㄐ', 'ㄑ': 'ㄑ', 'ㄒ': 'ㄒ',
  'ㄓ': 'ㄓ', 'ㄔ': 'ㄔ', 'ㄕ': 'ㄕ', 'ㄖ': 'ㄖ',
  'ㄗ': 'ㄗ', 'ㄘ': 'ㄘ', 'ㄙ': 'ㄙ',
  'ㄧ': '一', 'ㄨ': '乌', 'ㄩ': '迂',
  'ㄚ': '啊', 'ㄛ': '哦', 'ㄜ': '额', 'ㄝ': '诶',
  'ㄞ': '哀', 'ㄟ': '诶', 'ㄠ': '熬', 'ㄡ': '欧',
  'ㄢ': '安', 'ㄣ': '恩', 'ㄤ': '昂', 'ㄥ': '鞥', 'ㄦ': '儿',
};

class VoiceManager {
  private enabled: boolean = true;
  private synth: SpeechSynthesis | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private speak(text: string, lang: string = 'zh-CN') {
    if (!this.enabled || !this.synth) return;
    
    try {
      this.synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.8;
      utterance.pitch = 1.1;
      utterance.volume = 1;
      this.synth.speak(utterance);
    } catch (e) {
      console.log('Speech synthesis not available');
    }
  }

  speakLetter(letter: string, mode: 'pinyin' | 'zhuyin') {
    if (!this.enabled) return;
    
    const map = mode === 'pinyin' ? pinyinMap : zhuyinMap;
    const spoken = map[letter] || letter;
    this.speak(spoken, 'zh-CN');
  }

  speakWord(word: { name: string; pinyinDisplay?: string }) {
    if (!this.enabled) return;
    
    const text = `${word.name}`;
    this.speak(text, 'zh-CN');
  }

  speakWordWithPronunciation(word: { name: string; pinyinDisplay: string }) {
    if (!this.enabled) return;
    
    this.speak(word.name, 'zh-CN');
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const voiceManager = new VoiceManager();

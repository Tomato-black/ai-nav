import type { NavCategory } from './types';

export const audio: NavCategory = {
  id: 'audio',
  icon: 'audio',
  name: { zh: '音频与音乐', en: 'Audio & music' },
  desc: { zh: '歌曲生成、语音合成与音频处理', en: 'Song generation, TTS, and audio processing' },
  sites: [
    {
      id: 'suno', name: 'Suno', url: 'https://suno.com',
      desc: { zh: '一句话生成完整歌曲，含人声与编曲', en: 'Full songs — vocals and arrangement — from one line' },
      tags: [{ zh: '免费额度', en: 'Free tier' }], featured: true,
    },
    {
      id: 'udio', name: 'Udio', url: 'https://www.udio.com',
      desc: { zh: '高质量音乐生成，音色细腻', en: 'High-fidelity music generation with fine timbre' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'elevenlabs', name: 'ElevenLabs', url: 'https://elevenlabs.io',
      desc: { zh: '逼真语音合成、克隆与配音的行业标准', en: 'The industry standard for lifelike TTS and voice cloning' },
      tags: [{ zh: '配音', en: 'Voice' }],
    },
    {
      id: 'fish-audio', name: 'Fish Audio', url: 'https://fish.audio',
      desc: { zh: '开源语音模型，克隆与多语种合成', en: 'Open voice models for cloning and multilingual TTS' },
      tags: [{ zh: '开源', en: 'Open source' }],
    },
    {
      id: 'ttsmaker', name: 'TTSMaker', url: 'https://ttsmaker.cn',
      desc: { zh: '免费在线文字转语音，商用友好', en: 'Free online text-to-speech, commercial-friendly' },
      tags: [{ zh: '免费', en: 'Free' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'moises', name: 'Moises', url: 'https://moises.ai',
      desc: { zh: 'AI 分离人声与伴奏，乐手练习神器', en: 'AI stem separation — a musician’s practice tool' },
      tags: [{ zh: '音频处理', en: 'Processing' }],
    },
    {
      id: 'adobe-podcast', name: 'Adobe Podcast', url: 'https://podcast.adobe.com',
      desc: { zh: '一句话去除语音噪声，播客后期必备', en: 'One-click speech enhancement for podcasts' },
      tags: [{ zh: '免费', en: 'Free' }],
    },
    {
      id: 'whisper', name: 'Whisper', url: 'https://openai.com/index/whisper',
      desc: { zh: 'OpenAI 开源语音识别模型，多语种强', en: 'OpenAI’s open ASR model, strong across languages' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '转写', en: 'ASR' }],
    },
  ],
};

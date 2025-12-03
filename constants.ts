import { PortraitStyle } from './types';

export const PORTRAIT_STYLES: PortraitStyle[] = [
  {
    id: 'professional',
    title: '职业肖像照',
    description: 'Professional Headshot',
    prompt: 'A high-quality professional corporate headshot of this person. Wearing modern business attire, neutral studio background, confident expression, soft professional lighting. 8k resolution, photorealistic.',
    icon: '👔'
  },
  {
    id: 'fashion',
    title: '时尚写真',
    description: 'High Fashion',
    prompt: 'A high-fashion magazine photography shot of this person. Trendy stylish outfit, dynamic editorial pose, dramatic studio lighting, vogue aesthetic, sharp focus.',
    icon: '✨'
  },
  {
    id: 'gallery',
    title: '美术馆迷失的她/他',
    description: 'Lost in the Gallery',
    prompt: 'A candid artistic photo of this person wandering in a modern art gallery viewing paintings. Soft focus, dreamy atmosphere, ambient museum lighting, emotional and contemplative mood.',
    icon: '🖼️'
  },
  {
    id: 'bnw',
    title: '黑白艺术照',
    description: 'B&W Fine Art',
    prompt: 'A dramatic black and white fine art portrait of this person. High contrast, classic photography style, emotional expression, artistic shadow play, timeless look.',
    icon: '⚫'
  },
  {
    id: 'magazine',
    title: '美式杂志封面',
    description: 'US Magazine Cover',
    prompt: 'A vibrant American lifestyle magazine cover style portrait of this person. Bold colors, commercial aesthetic, energetic smile, sun-kissed lighting, outdoor or bright studio setting.',
    icon: '📰'
  },
  {
    id: 'cinematic',
    title: '电影肖像',
    description: 'Cinematic Close-up',
    prompt: 'A cinematic movie still close-up portrait of this person. Teal and orange color grading, anamorphic lens flare, shallow depth of field, dramatic emotional lighting, 4k movie production quality.',
    icon: '🎬'
  }
];
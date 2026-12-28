import type { Localized } from './localized';

export interface Section {
    slug: string;
    title: Localized;
}

export interface Chapter {
    id: string;
    emoji: string;
    title: Localized;
    description: Localized;
    sections: Section[];
}

export interface Part {
    title: Localized;
    chapters: Chapter[];
}

const text = (en: string, he: string, ar?: string): Localized => ({
    en,
    he,
    ar,
});

/**
 * Table of contents. Drives routes, sidebar, home page and prev/next links.
 * A page's text lives in src/content/<language>/<chapter id>/<slug>.md, and a
 * chapter's opening page in index.md.
 */
export const PARTS: Part[] = [
    {
        title: text('How we got here', 'איך הגענו לכאן', 'كيف وصلنا إلى هنا'),
        chapters: [
            {
                id: 'history',
                emoji: '🕰️',
                title: text(
                    'A History of Language AI',
                    'היסטוריה של בינה לשונית'
                ),
                description: text(
                    'Neural networks, language processing, winters and breakthroughs: eighty years in one story.',
                    'רשתות נוירונים, עיבוד שפה, חורפים ופריצות דרך: שמונים שנה בסיפור אחד.'
                ),
                sections: [
                    {
                        slug: 'first-neurons',
                        title: text('The First Neurons', 'הנוירונים הראשונים'),
                    },
                    {
                        slug: 'winters-and-backprop',
                        title: text(
                            'Winters and Backpropagation',
                            'חורפים והתפשטות לאחור'
                        ),
                    },
                    {
                        slug: 'deep-learning',
                        title: text(
                            'The Deep Learning Revolution',
                            'מהפכת הלמידה העמוקה'
                        ),
                    },
                    {
                        slug: 'early-nlp',
                        title: text(
                            'Early Language Machines',
                            'מכונות השפה הראשונות'
                        ),
                    },
                    {
                        slug: 'statistical-nlp',
                        title: text('The Statistical Turn', 'המהפך הסטטיסטי'),
                    },
                    {
                        slug: 'neural-nlp',
                        title: text(
                            'Neural Networks Learn Language',
                            'רשתות נוירונים לומדות שפה'
                        ),
                    },
                    {
                        slug: 'transformer-era',
                        title: text('The Transformer Era', 'עידן הטרנספורמר'),
                    },
                    {
                        slug: 'chatgpt-era',
                        title: text('ChatGPT and After', 'ChatGPT ומה שאחריו'),
                    },
                    {
                        slug: 'hardware-and-data',
                        title: text('Hardware and Data', 'חומרה ונתונים'),
                    },
                    {
                        slug: 'lessons',
                        title: text(
                            'Lessons from Eighty Years',
                            'לקחים משמונים שנה'
                        ),
                    },
                ],
            },
            {
                id: 'pre-transformer-techniques',
                emoji: '🧠',
                title: text(
                    'Pre-Transformer Techniques',
                    'טכניקות טרום-טרנספורמר',
                    'تقنيات ما قبل المحوّل'
                ),
                description: text(
                    'N-grams, RNNs, LSTMs, and seq2seq methods that shaped the path to Transformers.',
                    'N-gram, RNN, LSTM ו-seq2seq שעיצבו את הדרך למהפכת הטרנספורמר.',
                    'نماذج n-gram وRNN وLSTM وseq2seq التي مهّدت لفهم القفزة التي أحدثها المحوّل.'
                ),
                sections: [
                    {
                        slug: 'n-grams',
                        title: text('N-gram Models', 'מודלי N-gram'),
                    },
                    {
                        slug: 'tf-idf',
                        title: text(
                            'Bag of Words and TF-IDF',
                            'שק מילים ו-TF-IDF'
                        ),
                    },
                    {
                        slug: 'naive-bayes',
                        title: text('Naive Bayes', 'Naive Bayes'),
                    },
                    { slug: 'cnn', title: text('CNNs for Text', 'CNN לטקסט') },
                    {
                        slug: 'rnn',
                        title: text('Recurrent Networks', 'רשתות נשנות (RNN)'),
                    },
                    { slug: 'lstm', title: text('LSTM and GRU', 'LSTM ו-GRU') },
                    {
                        slug: 'seq2seq',
                        title: text(
                            'Seq2seq and the Bottleneck',
                            'Seq2seq וצוואר הבקבוק'
                        ),
                    },
                ],
            },
        ],
    },
    {
        title: text('The basics', 'היסודות'),
        chapters: [
            {
                id: 'math',
                emoji: '🧮',
                title: text('The Math You Need', 'המתמטיקה שצריך'),
                description: text(
                    'Vectors, matrices, slopes and probability, in pictures you can move.',
                    'וקטורים, מטריצות, שיפועים והסתברות, בתמונות שאפשר להזיז.'
                ),
                sections: [
                    { slug: 'vectors', title: text('Vectors', 'וקטורים') },
                    {
                        slug: 'dot-product',
                        title: text('The Dot Product', 'המכפלה הסקלרית'),
                    },
                    { slug: 'matrices', title: text('Matrices', 'מטריצות') },
                    { slug: 'slopes', title: text('Slopes', 'שיפועים') },
                    {
                        slug: 'probability',
                        title: text('Probability', 'הסתברות'),
                    },
                    {
                        slug: 'logarithms',
                        title: text(
                            'Logarithms and Entropy',
                            'לוגריתמים ואנטרופיה'
                        ),
                    },
                    {
                        slug: 'neural-network',
                        title: text('A Neural Network', 'רשת נוירונים'),
                    },
                ],
            },
        ],
    },
    {
        title: text(
            'From text to numbers',
            'מטקסט למספרים',
            'من النص إلى الأرقام'
        ),
        chapters: [
            {
                id: 'tokenization',
                emoji: '✂️',
                title: text('Tokenization', 'טוקניזציה', 'التوكنة'),
                description: text(
                    'How raw text is split into tokens using algorithms like BPE and WordPiece.',
                    'כיצד טקסט גולמי מפוצל לטוקנים באמצעות אלגוריתמים כגון BPE ו-WordPiece.'
                ),
                sections: [
                    {
                        slug: 'bpe',
                        title: text('Byte-Pair Encoding', 'Byte-Pair Encoding'),
                    },
                    {
                        slug: 'subword-algorithms',
                        title: text(
                            'Subword Algorithms',
                            'אלגוריתמי תת-מילים',
                            'خوارزميات الوحدات الفرعية'
                        ),
                    },
                    {
                        slug: 'unicode-and-bytes',
                        title: text('Characters and Bytes', 'תווים ובתים'),
                    },
                    {
                        slug: 'model-tokenizers',
                        title: text(
                            'Real Model Tokenizers',
                            'טוקנייזרים של מודלים אמיתיים',
                            'مرمّزات النماذج الحقيقية'
                        ),
                    },
                    {
                        slug: 'multilingual-edge-cases',
                        title: text(
                            'Multilingual & Edge Cases',
                            'רב-לשוני ומקרי קצה',
                            'تعدد اللغات والحالات الطرفية'
                        ),
                    },
                    {
                        slug: 'strange-failures',
                        title: text('Strange Failures', 'כשלים מוזרים'),
                    },
                    {
                        slug: 'prompt-engineering-implications',
                        title: text(
                            'Prompts and Token Budgets',
                            'פרומפטים ותקציב טוקנים',
                            'آثار هندسة المطالبات'
                        ),
                    },
                ],
            },
            {
                id: 'embeddings',
                emoji: '🔢',
                title: text('Embeddings', 'הטמעות', 'التضمينات'),
                description: text(
                    'Turning tokens into dense vectors and navigating semantic space.',
                    'הפיכת טוקנים לווקטורים צפופים ומעבר במרחב הסמנטי.'
                ),
                sections: [
                    {
                        slug: 'one-hot',
                        title: text(
                            'One-Hot: The First Days',
                            'One-Hot: הימים הראשונים',
                            'One-Hot: الأيام الأولى'
                        ),
                    },
                    {
                        slug: 'embedding-table',
                        title: text('The Embedding Table', 'טבלת ההטמעה'),
                    },
                    { slug: 'word2vec', title: text('Word2Vec', 'Word2Vec') },
                    {
                        slug: 'analogies',
                        title: text('Word Arithmetic', 'חשבון של מילים'),
                    },
                    {
                        slug: 'cosine-similarity',
                        title: text(
                            'Cosine Similarity & Distance',
                            'דמיון קוסינוס ומרחק',
                            'تشابه جيب التمام والمسافة'
                        ),
                    },
                    {
                        slug: 'bias',
                        title: text('Bias in Vectors', 'הטיות בווקטורים'),
                    },
                    {
                        slug: 'contextual-embeddings',
                        title: text(
                            'Contextual Embeddings',
                            'הטמעות הקשריות',
                            'التضمينات السياقية'
                        ),
                    },
                    {
                        slug: 'sentence-embeddings',
                        title: text('Sentence Embeddings', 'הטמעות משפטים'),
                    },
                    {
                        slug: 'positional-encodings',
                        title: text(
                            'Positional Encodings',
                            'קידודי מיקום',
                            'الترميزات الموضعية'
                        ),
                    },
                    {
                        slug: 'rope',
                        title: text(
                            'RoPE: Rotating Positions',
                            'RoPE: מיקום כסיבוב'
                        ),
                    },
                ],
            },
        ],
    },
    {
        title: text('Inside the model', 'בתוך המודל', 'داخل النموذج'),
        chapters: [
            {
                id: 'attention',
                emoji: '👁️',
                title: text('Attention', 'מנגנון קשב', 'الانتباه'),
                description: text(
                    'Self-attention, multi-head attention, and scaled dot-product attention.',
                    'קשב עצמי, קשב רב-ראשי ומכפלה סקלרית מנורמלת.'
                ),
                sections: [
                    {
                        slug: 'self-attention',
                        title: text(
                            'Self-Attention',
                            'קשב עצמי (Self-Attention)',
                            'الانتباه الذاتي'
                        ),
                    },
                    {
                        slug: 'by-hand',
                        title: text('Attention by Hand', 'קשב ביד'),
                    },
                    {
                        slug: 'scaling',
                        title: text(
                            'Why Divide by √d',
                            'למה מחלקים ב-\u200e√d'
                        ),
                    },
                    {
                        slug: 'causal-mask',
                        title: text('Causal Masking', 'מיסוך סיבתי'),
                    },
                    {
                        slug: 'multi-head',
                        title: text(
                            'Multi-Head Attention',
                            'קשב רב-ראשי',
                            'الانتباه متعدد الرؤوس'
                        ),
                    },
                    {
                        slug: 'what-heads-learn',
                        title: text('What Heads Learn', 'מה לומדים הראשים'),
                    },
                    {
                        slug: 'cross-attention',
                        title: text('Cross-Attention', 'קשב צולב'),
                    },
                    {
                        slug: 'kv-cache',
                        title: text('KV-Cache', 'KV-Cache', 'ذاكرة KV-Cache'),
                    },
                    {
                        slug: 'efficient-attention',
                        title: text('Efficient Attention', 'קשב יעיל'),
                    },
                ],
            },
            {
                id: 'transformer',
                emoji: '🏗️',
                title: text('Transformer', 'טרנספורמר', 'المحول'),
                description: text(
                    'Encoder/decoder blocks, residual connections, and layer normalisation.',
                    'בלוקי קודר/מפענח, חיבורים שיוריים ונרמול שכבות.'
                ),
                sections: [
                    {
                        slug: 'residual-stream',
                        title: text('The Residual Stream', 'הזרם השיורי'),
                    },
                    {
                        slug: 'normalization',
                        title: text('Layer Normalisation', 'נרמול שכבה'),
                    },
                    {
                        slug: 'feed-forward',
                        title: text(
                            'Feed-Forward Network',
                            'רשת Feed-Forward',
                            'شبكة Feed-Forward'
                        ),
                    },
                    {
                        slug: 'output-layer',
                        title: text(
                            'From Vectors to Words',
                            'מווקטורים למילים'
                        ),
                    },
                    {
                        slug: 'forward-pass',
                        title: text('A Full Forward Pass', 'מעבר קדימה מלא'),
                    },
                    {
                        slug: 'counting-parameters',
                        title: text('Counting Parameters', 'ספירת פרמטרים'),
                    },
                    {
                        slug: 'encoder',
                        title: text(
                            'Encoder',
                            'מקודד (Encoder)',
                            'مكدس Encoder'
                        ),
                    },
                    {
                        slug: 'decoder',
                        title: text(
                            'Decoder',
                            'מפענח (Decoder)',
                            'مكدس Decoder'
                        ),
                    },
                    {
                        slug: 'variants',
                        title: text('Choosing a Variant', 'בחירת גרסה'),
                    },
                ],
            },
            {
                id: 'architectures',
                emoji: '🧬',
                title: text('Modern Architectures', 'ארכיטקטורות מודרניות'),
                description: text(
                    'What has changed since 2017: experts, long context, state space models and diffusion.',
                    'מה השתנה מאז 2017: מומחים, הקשר ארוך, מודלי מרחב מצב ודיפוזיה.'
                ),
                sections: [
                    {
                        slug: 'mixture-of-experts',
                        title: text('Mixture of Experts', 'תערובת מומחים'),
                    },
                    {
                        slug: 'long-context',
                        title: text('Long Context', 'הקשר ארוך'),
                    },
                    {
                        slug: 'state-space-models',
                        title: text('State Space Models', 'מודלי מרחב מצב'),
                    },
                    {
                        slug: 'diffusion',
                        title: text(
                            'Diffusion Models for Text',
                            'מודלי דיפוזיה לטקסט'
                        ),
                    },
                ],
            },
        ],
    },
    {
        title: text(
            'Making and using models',
            'בונים מודלים ומשתמשים בהם',
            'بناء النماذج واستخدامها'
        ),
        chapters: [
            {
                id: 'data',
                emoji: '📚',
                title: text('Training Data', 'נתוני אימון'),
                description: text(
                    'Where the text comes from, and how it is cleaned, deduplicated, mixed and packed.',
                    'מאיפה מגיע הטקסט, ואיך מנקים אותו, מסירים כפילויות, מערבבים ואורזים.'
                ),
                sections: [
                    { slug: 'sources', title: text('Sources', 'מקורות') },
                    { slug: 'filtering', title: text('Filtering', 'סינון') },
                    {
                        slug: 'deduplication',
                        title: text('Removing Duplicates', 'הסרת כפילויות'),
                    },
                    { slug: 'mixing', title: text('The Mixture', 'התערובת') },
                    {
                        slug: 'packing',
                        title: text('Packing and Shuffling', 'אריזה וערבוב'),
                    },
                ],
            },
            {
                id: 'training',
                emoji: '🎯',
                title: text('Training', 'אימון', 'التدريب'),
                description: text(
                    'Pre-training objectives like next-token prediction and masked language modelling.',
                    'יעדי אימון מקדים כגון חיזוי הטוקן הבא ומידול שפה ממוסך.'
                ),
                sections: [
                    {
                        slug: 'next-token',
                        title: text(
                            'Causal Language Modelling',
                            'מודל שפה סיבתי',
                            'نمذجة اللغة السببية'
                        ),
                    },
                    {
                        slug: 'masked-lm',
                        title: text(
                            'Masked Language Modelling',
                            'מודל שפה ממוסך',
                            'نمذجة اللغة المقنّعة'
                        ),
                    },
                    {
                        slug: 'loss',
                        title: text('Loss and Perplexity', 'הפסד ו-Perplexity'),
                    },
                    {
                        slug: 'gradient-descent',
                        title: text('Gradient Descent', 'ירידת גרדיאנט'),
                    },
                    {
                        slug: 'backpropagation',
                        title: text('Backpropagation', 'Backpropagation'),
                    },
                    {
                        slug: 'optimizers',
                        title: text('Optimizers: Adam', 'אופטימייזרים: Adam'),
                    },
                    {
                        slug: 'learning-rate',
                        title: text(
                            'Learning Rate Schedules',
                            'לוח זמנים לקצב הלמידה'
                        ),
                    },
                    {
                        slug: 'overfitting',
                        title: text('Overfitting', 'התאמת יתר'),
                    },
                    {
                        slug: 'precision-and-stability',
                        title: text('Precision and Stability', 'דיוק ויציבות'),
                    },
                    {
                        slug: 'distributed-training',
                        title: text(
                            'Training on Many GPUs',
                            'אימון על הרבה GPU'
                        ),
                    },
                ],
            },
            {
                id: 'scaling',
                emoji: '📈',
                title: text('Scaling Laws', 'חוקי קנה מידה', 'قوانين القياس'),
                description: text(
                    'Chinchilla and compute-optimal training: what happens when you scale up.',
                    'Chinchilla ואימון אופטימלי מבחינת חישוב: מה קורה כשמגדילים.'
                ),
                sections: [
                    {
                        slug: 'power-laws',
                        title: text('Power Laws', 'חוקי חזקה'),
                    },
                    {
                        slug: 'compute',
                        title: text('Counting Compute', 'לספור חישוב'),
                    },
                    {
                        slug: 'chinchilla',
                        title: text(
                            'Chinchilla: Size or Data?',
                            'Chinchilla: גודל או נתונים?',
                            'تحجيم Chinchilla'
                        ),
                    },
                    {
                        slug: 'smaller-and-longer',
                        title: text(
                            'Smaller Models, Trained Longer',
                            'מודלים קטנים, אימון ארוך'
                        ),
                    },
                    {
                        slug: 'emergent-abilities',
                        title: text(
                            'Emergent Abilities',
                            'יכולות מתהוות',
                            'القدرات الناشئة'
                        ),
                    },
                    {
                        slug: 'running-out-of-data',
                        title: text('Running Out of Data', 'כשהנתונים נגמרים'),
                    },
                    {
                        slug: 'test-time',
                        title: text('Thinking Longer', 'לחשוב זמן רב יותר'),
                    },
                ],
            },
            {
                id: 'finetuning',
                emoji: '🎛️',
                title: text('Fine-Tuning', 'כוונון עדין', 'الضبط الدقيق'),
                description: text(
                    'Supervised fine-tuning, reward models, and proximal policy optimisation.',
                    'כוונון עדין מונחה, מודלי תגמול ו-PPO.'
                ),
                sections: [
                    {
                        slug: 'sft',
                        title: text(
                            'Supervised Fine-Tuning',
                            'כוונון מונחה',
                            'الضبط الدقيق المُشرف'
                        ),
                    },
                    {
                        slug: 'instruction-data',
                        title: text('Good Training Data', 'נתוני אימון טובים'),
                    },
                    {
                        slug: 'lora',
                        title: text(
                            'LoRA: Low-Rank Adaptation',
                            'LoRA: התאמה בדרגה נמוכה',
                            'LoRA: التكييف منخفض الرتبة'
                        ),
                    },
                    {
                        slug: 'reward-model',
                        title: text('Reward Models', 'מודלי תגמול'),
                    },
                    {
                        slug: 'rlhf',
                        title: text('RLHF & PPO', 'RLHF ו-PPO', 'RLHF وPPO'),
                    },
                    {
                        slug: 'dpo',
                        title: text(
                            'DPO: The Direct Route',
                            'DPO: הדרך הישירה'
                        ),
                    },
                    {
                        slug: 'ai-feedback',
                        title: text('Feedback from AI', 'משוב מבינה מלאכותית'),
                    },
                    {
                        slug: 'when-to-fine-tune',
                        title: text(
                            'Should You Fine-Tune?',
                            'האם כדאי לכוונן?'
                        ),
                    },
                ],
            },
            {
                id: 'inference',
                emoji: '⚡',
                title: text('Inference', 'הסקה', 'الاستدلال'),
                description: text(
                    'Temperature, top-k, top-p, and greedy decoding strategies.',
                    'טמפרטורה, top-k, top-p ואסטרטגיות פענוח חמדני.'
                ),
                sections: [
                    {
                        slug: 'greedy',
                        title: text('Greedy Decoding', 'פענוח חמדני'),
                    },
                    {
                        slug: 'temperature',
                        title: text('Temperature', 'טמפרטורה', 'الحرارة'),
                    },
                    {
                        slug: 'top-k-top-p',
                        title: text(
                            'Top-k & Top-p Sampling',
                            'דגימת Top-k ו-Top-p',
                            'أخذ العينات Top-k وTop-p'
                        ),
                    },
                    {
                        slug: 'beam-search',
                        title: text('Beam Search', 'Beam Search', 'بحث الحزمة'),
                    },
                    { slug: 'repetition', title: text('Repetition', 'חזרות') },
                    {
                        slug: 'stopping',
                        title: text(
                            'Stopping and Chat Templates',
                            'עצירה ותבניות שיחה'
                        ),
                    },
                    {
                        slug: 'structured-output',
                        title: text('Structured Output', 'פלט מובנה'),
                    },
                    {
                        slug: 'latency',
                        title: text('Where the Time Goes', 'לאן הולך הזמן'),
                    },
                    {
                        slug: 'speculative-decoding',
                        title: text('Speculative Decoding', 'פענוח ספקולטיבי'),
                    },
                ],
            },
            {
                id: 'agents',
                emoji: '🤖',
                title: text(
                    'Retrieval, Tools and Agents',
                    'אחזור, כלים וסוכנים'
                ),
                description: text(
                    'Giving a model an open book, a calculator and the ability to act.',
                    'לתת למודל ספר פתוח, מחשבון ויכולת לפעול.'
                ),
                sections: [
                    {
                        slug: 'retrieval',
                        title: text('Retrieval (RAG)', 'אחזור (RAG)'),
                    },
                    {
                        slug: 'chunking',
                        title: text(
                            'Splitting and Searching Well',
                            'לחלק ולחפש היטב'
                        ),
                    },
                    { slug: 'tools', title: text('Tools', 'כלים') },
                    {
                        slug: 'agent-loop',
                        title: text('The Agent Loop', 'לולאת הסוכן'),
                    },
                    {
                        slug: 'memory-and-teams',
                        title: text('Memory and Teams', 'זיכרון וצוותים'),
                    },
                ],
            },
            {
                id: 'reasoning',
                emoji: '🧩',
                title: text('Reasoning Models', 'מודלי חשיבה'),
                description: text(
                    'Models that think before they answer, how they learn it, and what it costs.',
                    'מודלים שחושבים לפני שהם עונים, איך הם לומדים את זה, וכמה זה עולה.'
                ),
                sections: [
                    {
                        slug: 'chain-of-thought',
                        title: text('Chain of Thought', 'שרשרת חשיבה'),
                    },
                    {
                        slug: 'search',
                        title: text(
                            'Searching and Stepping Back',
                            'לחפש ולחזור לאחור'
                        ),
                    },
                    { slug: 'verifiers', title: text('Verifiers', 'מאמתים') },
                    {
                        slug: 'learning-to-reason',
                        title: text('Learning to Think', 'ללמוד לחשוב'),
                    },
                    {
                        slug: 'thinking-budget',
                        title: text('How Long to Think', 'כמה זמן לחשוב'),
                    },
                    {
                        slug: 'faithfulness',
                        title: text(
                            'Are the Thoughts Real?',
                            'האם המחשבות אמיתיות?'
                        ),
                    },
                ],
            },
            {
                id: 'multimodal',
                emoji: '🖼️',
                title: text('Multimodal Models', 'מודלים רב-אופניים'),
                description: text(
                    'How the same architecture learns to see, hear and draw.',
                    'איך אותה ארכיטקטורה לומדת לראות, לשמוע ולצייר.'
                ),
                sections: [
                    {
                        slug: 'images-to-tokens',
                        title: text('From Image to Tokens', 'מתמונה לטוקנים'),
                    },
                    {
                        slug: 'clip',
                        title: text(
                            'CLIP: Images Meet Words',
                            'CLIP: תמונות פוגשות מילים'
                        ),
                    },
                    {
                        slug: 'vision-language',
                        title: text('Models That See', 'מודלים שרואים'),
                    },
                    {
                        slug: 'sound',
                        title: text('Sound and Speech', 'צליל ודיבור'),
                    },
                    {
                        slug: 'image-generation',
                        title: text('Generating Images', 'ליצור תמונות'),
                    },
                ],
            },
            {
                id: 'serving',
                emoji: '🚀',
                title: text('Serving and Quantization', 'הגשה וקוונטיזציה'),
                description: text(
                    'How a finished model becomes a fast and affordable service, or runs on your laptop.',
                    'איך מודל גמור הופך לשירות מהיר וזול, או רץ על המחשב הנייד שלכם.'
                ),
                sections: [
                    {
                        slug: 'quantization',
                        title: text('Quantization', 'קוונטיזציה'),
                    },
                    {
                        slug: 'quantization-methods',
                        title: text('Quantizing Well', 'קוונטיזציה טובה'),
                    },
                    {
                        slug: 'batching',
                        title: text('Continuous Batching', 'אצווה רציפה'),
                    },
                    {
                        slug: 'paged-memory',
                        title: text('Paged Memory', 'זיכרון בדפים'),
                    },
                    {
                        slug: 'distillation',
                        title: text('Distillation', 'זיקוק'),
                    },
                    {
                        slug: 'run-it-yourself',
                        title: text('Run It Yourself', 'להריץ בבית'),
                    },
                ],
            },
            {
                id: 'evaluation',
                emoji: '📏',
                title: text('Evaluation', 'הערכה'),
                description: text(
                    'How to tell whether a model is good, and why that is harder than it sounds.',
                    'איך יודעים אם מודל טוב, ולמה זה קשה יותר ממה שזה נשמע.'
                ),
                sections: [
                    {
                        slug: 'perplexity',
                        title: text('Perplexity', 'מדד ה-Perplexity'),
                    },
                    { slug: 'benchmarks', title: text('Benchmarks', 'מבחנים') },
                    {
                        slug: 'chance',
                        title: text('Luck and Error Bars', 'מזל וטווחי שגיאה'),
                    },
                    {
                        slug: 'contamination',
                        title: text('Contamination', 'זיהום'),
                    },
                    {
                        slug: 'arena',
                        title: text('Duels and Rankings', 'דו-קרבות ודירוגים'),
                    },
                    {
                        slug: 'judges',
                        title: text('Models as Judges', 'מודלים כשופטים'),
                    },
                    {
                        slug: 'your-own-test',
                        title: text('Build Your Own Test', 'לבנות מבחן משלכם'),
                    },
                ],
            },
            {
                id: 'safety',
                emoji: '🛡️',
                title: text('Alignment and Safety', 'יישור ובטיחות'),
                description: text(
                    'How models learn to do what we mean, and what happens when they do not.',
                    'איך מודלים לומדים לעשות את מה שאנחנו מתכוונים אליו, ומה קורה כשלא.'
                ),
                sections: [
                    {
                        slug: 'hallucinations',
                        title: text('Hallucinations', 'הזיות'),
                    },
                    {
                        slug: 'refusals',
                        title: text(
                            'Refusing at the Right Time',
                            'לסרב בזמן הנכון'
                        ),
                    },
                    { slug: 'sycophancy', title: text('Sycophancy', 'חנופה') },
                    {
                        slug: 'red-teaming',
                        title: text('Red Teaming', 'צוות אדום'),
                    },
                    {
                        slug: 'prompt-injection',
                        title: text('Prompt Injection', 'הזרקת פרומפט'),
                    },
                    {
                        slug: 'privacy',
                        title: text('Memory and Privacy', 'זיכרון ופרטיות'),
                    },
                    {
                        slug: 'oversight',
                        title: text(
                            'Supervising the Stronger',
                            'לפקח על החזק יותר'
                        ),
                    },
                ],
            },
            {
                id: 'interpretability',
                emoji: '🔬',
                title: text('Interpretability', 'פרשנות מודלים'),
                description: text(
                    'Looking inside a model to find out how it reaches its answers.',
                    'להסתכל לתוך המודל ולגלות איך הוא מגיע לתשובות.'
                ),
                sections: [
                    {
                        slug: 'probes',
                        title: text(
                            'Probes: What Is in There?',
                            'גששים: מה נמצא שם?'
                        ),
                    },
                    {
                        slug: 'superposition',
                        title: text('Superposition', 'סופרפוזיציה'),
                    },
                    {
                        slug: 'features',
                        title: text(
                            'Features: Untangling Concepts',
                            'מאפיינים: להפריד מושגים'
                        ),
                    },
                    { slug: 'circuits', title: text('Circuits', 'מעגלים') },
                    { slug: 'steering', title: text('Steering', 'היגוי') },
                ],
            },
        ],
    },
    {
        title: text('Build it yourself', 'לבנות בעצמכם', 'ابنِ بنفسك'),
        chapters: [
            {
                id: 'project',
                emoji: '🛠️',
                title: text('Project: a Tiny GPT', 'פרויקט: GPT זעיר'),
                description: text(
                    'Write a complete GPT in about 125 lines and train it on your own computer.',
                    'כתבו GPT שלם בכ-125 שורות ואמנו אותו על המחשב שלכם.'
                ),
                sections: [
                    {
                        slug: 'data',
                        title: text('From Text to Exercises', 'מטקסט לתרגילים'),
                    },
                    {
                        slug: 'attention',
                        title: text('Writing the Attention', 'לכתוב את הקשב'),
                    },
                    {
                        slug: 'model',
                        title: text('Assembling the Model', 'להרכיב את המודל'),
                    },
                    {
                        slug: 'training',
                        title: text('Training It', 'לאמן אותו'),
                    },
                    {
                        slug: 'writing',
                        title: text('Letting It Write', 'לתת לו לכתוב'),
                    },
                    {
                        slug: 'experiments',
                        title: text('Taking Parts Out', 'להוציא חלקים'),
                    },
                ],
            },
        ],
    },
];

export const CHAPTERS: Chapter[] = PARTS.flatMap((part) => part.chapters);

export interface BookPageInfo {
    path: string;
    title: Localized;
    chapter: Chapter;
    /** Undefined for a chapter's opening page. */
    section?: Section;
}

/** Every page of the book in reading order. */
export const PAGES: BookPageInfo[] = CHAPTERS.flatMap((chapter) => [
    { path: `/${chapter.id}`, title: chapter.title, chapter },
    ...chapter.sections.map((section) => ({
        path: `/${chapter.id}/${section.slug}`,
        title: section.title,
        chapter,
        section,
    })),
]);

export const findPageIndex = (pathname: string) =>
    PAGES.findIndex((page) => page.path === pathname.replace(/(.)\/$/, '$1'));

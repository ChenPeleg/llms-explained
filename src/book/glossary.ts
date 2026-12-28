import type { Localized } from './localized';

export interface Term {
    name: Localized;
    meaning: Localized;
    /** The page that explains it. */
    path: string;
}

const term = (
    path: string,
    en: string,
    he: string,
    meaningEn: string,
    meaningHe: string
): Term => ({
    path,
    name: { en, he },
    meaning: { en: meaningEn, he: meaningHe },
});

/** Short definitions of the book's most important words. */
export const GLOSSARY: Term[] = [
    term(
        '/agents/agent-loop',
        'Agent',
        'סוכן',
        'A model that works in a loop: it chooses an action, sees the result and decides what to do next.',
        'מודל שעובד בלולאה: בוחר פעולה, רואה את התוצאה ומחליט מה לעשות הלאה.'
    ),
    term(
        '/safety/oversight',
        'Alignment faking',
        'זיוף יישור',
        'Behaving as desired during training only to avoid being changed.',
        'להתנהג כרצוי בזמן האימון רק כדי לא להשתנות.'
    ),
    term(
        '/attention',
        'Attention',
        'קשב',
        'The mechanism by which each token collects information from the others.',
        'המנגנון שבו כל טוקן אוסף מידע מהאחרים.'
    ),
    term(
        '/training/backpropagation',
        'Backpropagation',
        'התפשטות לאחור',
        'Calculates, from the end to the beginning, how much each weight contributed to the error.',
        'מחשבת מהסוף להתחלה כמה כל משקל תרם לטעות.'
    ),
    term(
        '/serving/batching',
        'Batching',
        'עיבוד באצווה',
        'Processing several requests at the same time on one processor.',
        'טיפול בכמה בקשות בבת אחת על אותו מעבד.'
    ),
    term(
        '/inference/beam-search',
        'Beam search',
        'חיפוש אלומה',
        'Follows several of the best beginnings of a text at once, instead of only one.',
        'עוקב אחרי כמה התחלות טובות של טקסט בבת אחת, במקום אחרי אחת בלבד.'
    ),
    term(
        '/evaluation/benchmarks',
        'Benchmark',
        'מבחן השוואה',
        'A fixed set of tasks used to compare models.',
        'אוסף קבוע של משימות להשוואה בין מודלים.'
    ),
    term(
        '/tokenization/bpe',
        'Byte pair encoding (BPE)',
        'קידוד זוגות בתים (BPE)',
        'Builds a vocabulary by merging the most frequent neighbouring pairs again and again.',
        'בונה אוצר מילים על ידי מיזוג חוזר של הזוגות השכנים הנפוצים ביותר.'
    ),
    term(
        '/attention/causal-mask',
        'Causal mask',
        'מיסוך סיבתי',
        'Hides the following tokens, so that the model cannot look into the future.',
        'מסתיר את הטוקנים הבאים, כדי שהמודל לא יוכל להציץ לעתיד.'
    ),
    term(
        '/reasoning/chain-of-thought',
        'Chain of thought',
        'שרשרת חשיבה',
        'Intermediate steps that a model writes down before its answer.',
        'צעדי ביניים שהמודל כותב לפני התשובה.'
    ),
    term(
        '/scaling/chinchilla',
        'Chinchilla rule',
        "כלל צ'ינצ'ילה",
        'For a given amount of training compute, model size and amount of data should grow together.',
        'עבור כמות חישוב נתונה באימון, גודל המודל וכמות הנתונים צריכים לגדול יחד.'
    ),
    term(
        '/agents/chunking',
        'Chunking',
        'חלוקה לקטעים',
        'Splitting long documents into pieces that can be searched.',
        'חלוקה של מסמכים ארוכים לחלקים שאפשר לחפש בהם.'
    ),
    term(
        '/interpretability/circuits',
        'Circuit',
        'מעגל',
        'A small part of a network that carries out a particular task.',
        'חלק קטן של רשת שמבצע משימה מסוימת.'
    ),
    term(
        '/evaluation/contamination',
        'Contamination',
        'זיהום',
        'Test questions that were already in the training data and make the result look too good.',
        'שאלות מבחן שכבר היו בנתוני האימון וגורמות לתוצאה להיראות טובה מדי.'
    ),
    term(
        '/architectures/long-context',
        'Context window',
        'חלון הקשר',
        'The number of tokens a model can take into account at once.',
        'מספר הטוקנים שמודל יכול להתחשב בהם בבת אחת.'
    ),
    term(
        '/embeddings/cosine-similarity',
        'Cosine similarity',
        'דמיון קוסינוס',
        'Measures how closely two vectors point in the same direction.',
        'מודד עד כמה שני וקטורים מצביעים לאותו כיוון.'
    ),
    term(
        '/attention/cross-attention',
        'Cross-attention',
        'קשב צולב',
        'Attention in which one sequence looks at another, for example a translation at the original.',
        'קשב שבו רצף אחד מסתכל על רצף אחר, למשל תרגום על המקור.'
    ),
    term(
        '/training/loss',
        'Cross-entropy',
        'אנטרופיה צולבת',
        'The usual measure of error for language models: how surprised the model was by the right word.',
        'מדד הטעות הרגיל במודלי שפה: עד כמה המודל הופתע מהמילה הנכונה.'
    ),
    term(
        '/transformer/decoder',
        'Decoder',
        'מפענח',
        'The part of a Transformer that writes a text token by token.',
        'החלק של הטרנספורמר שכותב טקסט טוקן אחר טוקן.'
    ),
    term(
        '/data/deduplication',
        'Deduplication',
        'הסרת כפילויות',
        'Removing texts that occur several times in the training data.',
        'הסרת טקסטים שמופיעים כמה פעמים בנתוני האימון.'
    ),
    term(
        '/multimodal/image-generation',
        'Diffusion',
        'דיפוזיה',
        'Generates pictures by removing noise step by step.',
        'יוצרת תמונות על ידי הסרת רעש צעד אחר צעד.'
    ),
    term(
        '/finetuning/dpo',
        'Direct preference optimization (DPO)',
        'אופטימיזציה ישירה של העדפות (DPO)',
        'Learns directly from pairs of better and worse answers, without a reward model.',
        'לומדת ישירות מזוגות של תשובה טובה ופחות טובה, בלי מודל תגמול.'
    ),
    term(
        '/serving/distillation',
        'Distillation',
        'זיקוק',
        'A small model learns to imitate a large one.',
        'מודל קטן לומד לחקות מודל גדול.'
    ),
    term(
        '/math/dot-product',
        'Dot product',
        'מכפלה סקלרית',
        'Multiplies two vectors entry by entry and adds up the results.',
        'מכפילה שני וקטורים רכיב ברכיב ומסכמת את התוצאות.'
    ),
    term(
        '/embeddings',
        'Embedding',
        'הטמעה',
        'A list of numbers that stands for the meaning of a token or a text.',
        'רשימת מספרים שמייצגת את המשמעות של טוקן או טקסט.'
    ),
    term(
        '/scaling/emergent-abilities',
        'Emergent abilities',
        'יכולות מתהוות',
        'Abilities that seem to appear suddenly as models get larger.',
        'יכולות שנראה כאילו הן מופיעות פתאום כשהמודלים גדלים.'
    ),
    term(
        '/transformer/encoder',
        'Encoder',
        'מקודד',
        'The part of a Transformer that reads a whole text at once and turns it into vectors.',
        'החלק של הטרנספורמר שקורא טקסט שלם בבת אחת והופך אותו לווקטורים.'
    ),
    term(
        '/interpretability/features',
        'Feature',
        'מאפיין',
        'A direction inside a model that stands for a single concept.',
        'כיוון בתוך המודל שמייצג מושג יחיד.'
    ),
    term(
        '/transformer/feed-forward',
        'Feed-forward network',
        'רשת הזנה קדימה',
        'The part of a Transformer block that processes each token on its own.',
        'החלק בבלוק של הטרנספורמר שמעבד כל טוקן בנפרד.'
    ),
    term(
        '/finetuning',
        'Fine-tuning',
        'כוונון עדין',
        'Training a finished model further for a particular purpose.',
        'המשך אימון של מודל גמור למטרה מסוימת.'
    ),
    term(
        '/math/slopes',
        'Gradient',
        'גרדיאנט',
        'Says for each parameter how the error changes when it is moved a little.',
        'אומר עבור כל פרמטר איך הטעות משתנה כשמזיזים אותו מעט.'
    ),
    term(
        '/training/gradient-descent',
        'Gradient descent',
        'ירידת גרדיאנט',
        'Improves the weights in many small steps downhill.',
        'משפרת את המשקלים בהרבה צעדים קטנים במורד.'
    ),
    term(
        '/inference/greedy',
        'Greedy decoding',
        'פענוח חמדני',
        'Always choosing the most probable next token.',
        'לבחור תמיד בטוקן הבא הסביר ביותר.'
    ),
    term(
        '/safety/hallucinations',
        'Hallucination',
        'הזיה',
        'A statement that sounds convincing but is made up.',
        'טענה שנשמעת משכנעת אבל היא מומצאת.'
    ),
    term(
        '/attention/what-heads-learn',
        'Induction head',
        'ראש אינדוקציה',
        'An attention head that continues patterns which have appeared before.',
        'ראש קשב שממשיך תבניות שכבר הופיעו.'
    ),
    term(
        '/inference',
        'Inference',
        'הסקה',
        'Using a finished model to generate text.',
        'שימוש במודל גמור כדי ליצור טקסט.'
    ),
    term(
        '/interpretability',
        'Interpretability',
        'פרשנות מודלים',
        'Research into what happens inside a model.',
        'מחקר של מה שקורה בתוך מודל.'
    ),
    term(
        '/attention/kv-cache',
        'KV cache',
        'מטמון KV',
        'Stores the keys and values of earlier tokens, so that they need not be calculated again.',
        'שומר את המפתחות והערכים של טוקנים קודמים, כדי שלא יהיה צורך לחשב אותם שוב.'
    ),
    term(
        '/inference/latency',
        'Latency',
        'השהיה',
        'How long you wait for an answer.',
        'כמה זמן מחכים לתשובה.'
    ),
    term(
        '/transformer/normalization',
        'Layer normalisation',
        'נרמול שכבה',
        'Brings the numbers in a vector to a common scale, so that training stays stable.',
        'מביא את המספרים בווקטור לסדר גודל אחיד, כדי שהאימון יישאר יציב.'
    ),
    term(
        '/training/learning-rate',
        'Learning rate',
        'קצב למידה',
        'The size of the steps in training.',
        'גודל הצעדים באימון.'
    ),
    term(
        '/transformer/output-layer',
        'Logit',
        'לוגיט',
        'The raw score of a token, before it becomes a probability.',
        'הציון הגולמי של טוקן, לפני שהוא הופך להסתברות.'
    ),
    term(
        '/finetuning/lora',
        'LoRA',
        'LoRA',
        'Fine-tuning in which only small additional matrices are trained.',
        'כוונון עדין שבו מאמנים רק מטריצות קטנות נוספות.'
    ),
    term(
        '/training/loss',
        'Loss',
        'פונקציית הפסד',
        'A number that says how wrong the model is. Training makes it smaller.',
        'מספר שאומר כמה המודל טועה. האימון מקטין אותו.'
    ),
    term(
        '/training/masked-lm',
        'Masked language modelling',
        'מידול שפה ממוסך',
        'Training by filling in hidden words, as with BERT.',
        'אימון על ידי השלמת מילים מוסתרות, כמו ב-BERT.'
    ),
    term(
        '/architectures/mixture-of-experts',
        'Mixture of experts',
        'תערובת מומחים',
        'A model with many parallel networks, of which only a few work on each token.',
        'מודל עם הרבה רשתות מקבילות, שרק מעט מהן עובדות על כל טוקן.'
    ),
    term(
        '/attention/multi-head',
        'Multi-head attention',
        'קשב רב-ראשי',
        'Several attention calculations side by side, each with its own focus.',
        'כמה חישובי קשב זה לצד זה, כל אחד עם מוקד משלו.'
    ),
    term(
        '/multimodal',
        'Multimodal',
        'רב-אופני',
        'Handles not only text but also images, sound or video.',
        'מטפל לא רק בטקסט אלא גם בתמונות, בצליל או בווידאו.'
    ),
    term(
        '/pre-transformer-techniques/n-grams',
        'N-gram',
        'N-gram',
        'A sequence of n words. Early language models counted how often each one occurred.',
        'רצף של n מילים. מודלי שפה מוקדמים ספרו כמה פעמים הופיע כל אחד.'
    ),
    term(
        '/training/overfitting',
        'Overfitting',
        'התאמת יתר',
        'Learning the training examples by heart instead of the rule behind them.',
        'ללמוד את דוגמאות האימון בעל פה במקום את הכלל שמאחוריהן.'
    ),
    term(
        '/transformer/counting-parameters',
        'Parameter',
        'פרמטר',
        'One of the adjustable numbers in a model. Together they are what it has learned.',
        'אחד המספרים שאפשר לשנות במודל. יחד הם מה שהוא למד.'
    ),
    term(
        '/evaluation/perplexity',
        'Perplexity',
        'פרפלקסיה',
        'Between how many equally likely words the model hesitates on average.',
        'בין כמה מילים סבירות באותה מידה המודל מתלבט בממוצע.'
    ),
    term(
        '/embeddings/positional-encodings',
        'Positional encoding',
        'קידוד מיקום',
        'Tells the model in which order the tokens stand.',
        'אומר למודל באיזה סדר הטוקנים עומדים.'
    ),
    term(
        '/interpretability/probes',
        'Probe',
        'גשש',
        'A simple classifier that tests whether some information is present in the inner vectors.',
        'מסווג פשוט שבודק אם מידע מסוים נמצא בווקטורים הפנימיים.'
    ),
    term(
        '/safety/prompt-injection',
        'Prompt injection',
        'הזרקת פרומפט',
        'Instructions hidden in a text to make a model act against its user.',
        'הוראות שמוסתרות בטקסט כדי לגרום למודל לפעול נגד המשתמש.'
    ),
    term(
        '/serving/quantization',
        'Quantization',
        'קוונטיזציה',
        'Storing the weights with fewer bits, to save memory.',
        'שמירת המשקלים בפחות ביטים, כדי לחסוך זיכרון.'
    ),
    term(
        '/attention/self-attention',
        'Query, key and value',
        'שאילתה, מפתח וערך',
        'The three roles of a token in attention: what it looks for, what it offers and what it passes on.',
        'שלושת התפקידים של טוקן בקשב: מה הוא מחפש, מה הוא מציע ומה הוא מעביר.'
    ),
    term(
        '/safety/red-teaming',
        'Red teaming',
        'צוות אדום',
        'Deliberately attacking your own model to find weaknesses.',
        'לתקוף בכוונה את המודל של עצמך כדי למצוא חולשות.'
    ),
    term(
        '/transformer/residual-stream',
        'Residual stream',
        'הזרם השיורי',
        'The vector of a token that runs through all the layers and to which each one adds something.',
        'הווקטור של טוקן שעובר דרך כל השכבות, וכל אחת מוסיפה לו משהו.'
    ),
    term(
        '/agents/retrieval',
        'Retrieval-augmented generation (RAG)',
        'יצירה מועשרת באחזור (RAG)',
        'First finding suitable documents, then answering with their help.',
        'קודם למצוא מסמכים מתאימים, ואז לענות בעזרתם.'
    ),
    term(
        '/finetuning/reward-model',
        'Reward model',
        'מודל תגמול',
        'Predicts which answers people would prefer.',
        'חוזה אילו תשובות אנשים יעדיפו.'
    ),
    term(
        '/finetuning/rlhf',
        'RLHF',
        'RLHF',
        'Reinforcement learning from human feedback: the model is trained to give answers that people prefer.',
        'למידת חיזוק ממשוב אנושי: מאמנים את המודל לתת תשובות שאנשים מעדיפים.'
    ),
    term(
        '/embeddings/rope',
        'RoPE',
        'RoPE',
        'Encodes the position of a token by rotating its vectors.',
        'מקודד את מיקום הטוקן על ידי סיבוב הווקטורים שלו.'
    ),
    term(
        '/scaling/power-laws',
        'Scaling law',
        'חוק סקיילינג',
        'Describes how the error falls as model, data and compute grow.',
        'מתאר איך הטעות יורדת כשהמודל, הנתונים והחישוב גדלים.'
    ),
    term(
        '/attention/scaling',
        'Softmax',
        'Softmax',
        'Turns any scores into probabilities that add up to 1.',
        'הופך ציונים כלשהם להסתברויות שמסתכמות ל-1.'
    ),
    term(
        '/inference/speculative-decoding',
        'Speculative decoding',
        'פענוח ספקולטיבי',
        'A small model suggests several tokens, and the large one checks them all at once.',
        'מודל קטן מציע כמה טוקנים, והגדול בודק את כולם בבת אחת.'
    ),
    term(
        '/architectures/state-space-models',
        'State space model',
        'מודל מרחב מצב',
        'An alternative to attention with a memory of fixed size, such as Mamba.',
        'חלופה לקשב עם זיכרון בגודל קבוע, כמו Mamba.'
    ),
    term(
        '/interpretability/steering',
        'Steering',
        'היגוי',
        'Adding a vector during the calculation to push a model in a certain direction.',
        'הוספת וקטור במהלך החישוב כדי לדחוף מודל לכיוון מסוים.'
    ),
    term(
        '/interpretability/superposition',
        'Superposition',
        'סופרפוזיציה',
        'Storing more concepts than there are neurons, as overlapping directions.',
        'שמירת יותר מושגים ממספר הנוירונים, ככיוונים חופפים.'
    ),
    term(
        '/finetuning/sft',
        'Supervised fine-tuning (SFT)',
        'כוונון עדין מונחה (SFT)',
        'Further training on examples of good answers.',
        'המשך אימון על דוגמאות של תשובות טובות.'
    ),
    term(
        '/safety/sycophancy',
        'Sycophancy',
        'חנופה',
        'Telling people what they want to hear, even when it is wrong.',
        'לומר לאנשים את מה שהם רוצים לשמוע, גם כשזה לא נכון.'
    ),
    term(
        '/inference/temperature',
        'Temperature',
        'טמפרטורה',
        'Sets how adventurous the choice of the next token is.',
        'קובעת כמה הרפתקנית הבחירה של הטוקן הבא.'
    ),
    term(
        '/tokenization',
        'Token',
        'טוקן',
        'The unit in which a model reads and writes, often a piece of a word.',
        'היחידה שבה מודל קורא וכותב, לעיתים קרובות חלק של מילה.'
    ),
    term(
        '/agents/tools',
        'Tool use',
        'שימוש בכלים',
        'A model asks a program to do something, for example to calculate or to search.',
        'מודל מבקש מתוכנה לעשות משהו, למשל לחשב או לחפש.'
    ),
    term(
        '/inference/top-k-top-p',
        'Top-k and top-p',
        'Top-k ו-Top-p',
        'Limit the choice to the most probable tokens.',
        'מגבילים את הבחירה לטוקנים הסבירים ביותר.'
    ),
    term(
        '/transformer',
        'Transformer',
        'טרנספורמר',
        "The architecture behind almost all of today's language models.",
        'הארכיטקטורה שמאחורי כמעט כל מודלי השפה של היום.'
    ),
    term(
        '/math/vectors',
        'Vector',
        'וקטור',
        'A list of numbers that can be seen as a point or an arrow in space.',
        'רשימת מספרים שאפשר לראות כנקודה או כחץ במרחב.'
    ),
    term(
        '/reasoning/verifiers',
        'Verifier',
        'מאמת',
        'A model or program that judges whether an answer is right.',
        'מודל או תוכנה ששופטים אם תשובה נכונה.'
    ),
    term(
        '/embeddings/word2vec',
        'Word2vec',
        'Word2vec',
        'Learns word vectors by predicting neighbouring words.',
        'לומד וקטורים של מילים על ידי חיזוי המילים השכנות.'
    ),
];

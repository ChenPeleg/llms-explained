Sound is air that trembles. A microphone measures this trembling, for speech usually 16,000 times per second. One minute is almost a million numbers. That is too many, and one number on its own says nothing.

## From a wave to a picture

The ear does not hear individual vibrations, but *pitches*. Mathematics can do this too: the Fourier transform breaks a short piece of sound down into its frequencies. If you do this for one moment after another, you get a picture, the **spectrogram**. From left to right is time, from bottom to top the pitch, and the brightness shows the loudness.

:::widget SoundMixer

And we already know how to process pictures.

## Speech recognition: Whisper

*Whisper* from OpenAI (2022) is an [encoder-decoder](/transformer/variants). The encoder reads a spectrogram of 30 seconds, and the decoder writes the text. The model was trained on 680,000 hours of audio from the internet, with the transcripts found there. That is over 77 years of listening without a break.

This variety makes it robust against accents and noise. But if it is quiet, Whisper sometimes writes sentences that nobody said. It has learned to always write *something*.

## Sound as tokens

So that a model can also *produce* sound, sound must become a sequence of tokens. A **neural codec** compresses a short moment to a few numbers from a fixed list, much like a [vocabulary](/tokenization). A language model can then continue the sequence: speech, music, or the sound of rain.

This makes fluent conversations possible, without the detour via text. The tone of voice, laughter and hesitation are kept.

:::warning Cloned voices
A few seconds of recording are enough to imitate a voice. If a familiar voice asks you urgently for money on the phone, hang up and call back on the number you know.
:::

:::quiz
Why does Whisper process a spectrogram and not the raw wave?
- [ ] Because spectrograms are more colourful
- [x] Because it shows the pitches directly, with far fewer numbers
- [ ] Because waves cannot be stored
> Which pitches sound when is precisely what distinguishes speech sounds. In the raw wave this information is hidden.
:::

## Read the originals

- Radford and colleagues (2022), [Robust Speech Recognition via Large-Scale Weak Supervision](https://arxiv.org/abs/2212.04356) (Whisper)
- Borsos and colleagues (2022), [AudioLM](https://arxiv.org/abs/2209.03143)

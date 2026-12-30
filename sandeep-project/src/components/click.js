let audio;

// The sound of a real wall switch, made on the spot so nothing has to load.
export function playClick(on) {
  try {
    audio ??= new AudioContext();
    audio.resume();
    const length = Math.floor(audio.sampleRate * 0.035);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.13));
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = on ? 2300 : 1600;
    gain.gain.value = 0.7;
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start();
  } catch {
    // Sound is a bonus; the switch works without it.
  }
}

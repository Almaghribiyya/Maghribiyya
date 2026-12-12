import type { Phase } from './world/pixels'

export class Sound {
  private context?: AudioContext
  private music?: GainNode
  private effects?: GainNode
  private timer?: number
  private current: Phase = 'sore'
  private output = { music: 0.3, effects: 0.45 }
  enabled = false

  async enable() {
    try {
      if (!this.context) {
        this.context = new AudioContext()
        this.music = this.context.createGain()
        this.effects = this.context.createGain()
        this.music.connect(this.context.destination)
        this.effects.connect(this.context.destination)
      }
      await this.context.resume()
      if (this.context.state !== 'running') return false
      this.enabled = true
      this.volume(this.output.music, this.output.effects)
      this.refresh()
      return true
    } catch {
      return false
    }
  }
  mute() {
    this.enabled = false
    this.volume(this.output.music, this.output.effects)
    this.refresh()
  }
  volume(music: number, effects: number) {
    this.output = { music, effects }
    if (this.music) this.music.gain.value = this.enabled ? music : 0
    if (this.effects) this.effects.gain.value = this.enabled ? effects : 0
  }
  phase(phase: Phase) {
    if (phase === this.current) return
    this.current = phase
    this.refresh()
  }
  refresh() {
    window.clearInterval(this.timer)
    if (!this.enabled || document.hidden) return
    this.ambience()
    this.timer = window.setInterval(() => this.ambience(), 6600)
  }
  dispose() {
    this.mute()
    void this.context?.close().catch(() => {})
  }

  radio(channel: number) {
    switch (channel) {
      case 0:
        this.notes([196, 247, 294, 220, 262, 330], 0.12, 'triangle')
        break
      case 1:
        this.notes([392, 294], 0.14, 'square')
        break
      case 2:
        this.notes([330, 330, 440], 0.18, 'triangle')
        break
      case 3:
        this.notes([392, 494, 587], 0.18, 'sine')
        break
      case 4:
        this.noise(0, 0.35, 1500, 0.08)
        break
    }
  }
  tape() {
    this.tone(740, 0, 0.2, 'sine', false, 0.2)
    this.tone(990, 0.06, 0.25, 'sine', false, 0.1)
    ;[349, 440, 523].forEach((n, i) => this.tone(n, 0.55 + i * 0.23, 0.18, 'triangle', false, 0.2))
    this.noise(1.43, 0.1, 540, 0.3)
    this.noise(1.75, 0.3, 1850, 0.12)
  }
  private notes(notes: number[], spacing: number, type: OscillatorType) {
    notes.forEach((n, i) => this.tone(n, i * spacing, 0.26, type, false, 0.13))
  }
  private ambience() {
    const motifs = {
      sore: [196, 247, 294, 330, 294, 247],
      senja: [165, 196, 247, 294, 247, 196],
      malam: [147, 175, 220, 262, 220, 175],
    }
    motifs[this.current].forEach((freq, i) => {
      this.tone(freq, i * 0.49, 1.25, 'triangle', true, 0.1)
      this.tone(freq / 2, i * 0.49, 1.45, 'sine', true, 0.06)
    })
    if (this.current === 'sore') {
      this.tone(940, 3.7, 0.16, 'sine', false, 0.07)
      this.noise(4.4, 0.5, 420, 0.06)
    } else if (this.current === 'senja') {
      for (let i = 0; i < 9; i++) this.noise(i * 0.53, 0.43, 980 + i * 90, 0.065)
    } else {
      for (let i = 0; i < 5; i++) this.tone(2310, 3.2 + i * 0.14, 0.06, 'sine', false, 0.035)
      this.noise(4.2, 0.25, 430, 0.12)
    }
  }
  private tone(
    frequency: number,
    delay: number,
    duration: number,
    type: OscillatorType,
    music: boolean,
    amp: number,
  ) {
    const ctx = this.context,
      out = music ? this.music : this.effects
    if (!this.enabled || !ctx || !out) return
    const t = ctx.currentTime + delay
    const oscillator = ctx.createOscillator()
    oscillator.type = type
    oscillator.frequency.value = frequency
    const level = ctx.createGain()
    level.gain.setValueAtTime(0.001, t)
    level.gain.linearRampToValueAtTime(amp, t + 0.025)
    level.gain.exponentialRampToValueAtTime(0.001, t + duration)
    oscillator.connect(level).connect(out)
    oscillator.start(t)
    oscillator.stop(t + duration)
  }
  private noise(delay: number, duration: number, frequency: number, volume: number) {
    const ctx = this.context
    if (!this.enabled || !ctx || !this.effects) return
    const buffer = ctx.createBuffer(1, Math.ceil(duration * ctx.sampleRate), ctx.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++)
      samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length)
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency
    const gain = ctx.createGain()
    gain.gain.value = volume
    source.connect(filter).connect(gain).connect(this.effects)
    source.start(ctx.currentTime + delay)
  }
}

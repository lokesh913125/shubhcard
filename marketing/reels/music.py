"""Generate an original, royalty-free Indian-style background track for a reel.

    python3 music.py out/reel1.json out/reel1.wav

Tanpura drone + dholak (keherwa taal) + plucked melody in raag Bhupali
(Sa Re Ga Pa Dha), plus a whoosh at every scene cut and a bell at the end card.
Everything is synthesised here with numpy, so there is no copyright issue.
"""
import json
import sys
import wave

import numpy as np

SR = 44100
SA = 277.18  # C#4 as Sa
BPM = 104


def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def tanpura(dur):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    # Pa, Sa', Sa', Sa (low) plucked every half bar in a cycle, long sustain with buzzing harmonics
    notes = [SA * 1.5 / 2, SA, SA, SA / 2]
    step = 60 / BPM * 2
    k = 0
    while k * step < dur:
        f = notes[k % 4]
        s = int(k * step * SR)
        n = min(len(t) - s, int(step * 4 * SR))
        tt = np.arange(n) / SR
        tone = sum((0.6 / h) * np.sin(2 * np.pi * f * h * tt + 0.3 * np.sin(2 * np.pi * 3 * tt)) for h in range(1, 9))
        out[s:s + n] += tone * np.exp(-tt / 2.2) * np.minimum(1, tt / 0.02)
        k += 1
    return out * 0.09


def drum(kind, n):
    t = np.arange(n) / SR
    if kind == 'dha':  # bass + slap
        pitch = 95 * np.exp(-t * 9) + 60
        b = np.sin(2 * np.pi * np.cumsum(pitch) / SR) * np.exp(-t * 7)
        return b * 0.9 + drum('na', n) * 0.5
    if kind == 'ge':
        pitch = 80 * np.exp(-t * 6) + 55
        return np.sin(2 * np.pi * np.cumsum(pitch) / SR) * np.exp(-t * 6) * 0.8
    if kind == 'na':  # high ringing stroke
        noise = np.random.default_rng(1).standard_normal(n) * np.exp(-t * 60) * 0.3
        ring = np.sin(2 * np.pi * 520 * t) * np.exp(-t * 18) + 0.5 * np.sin(2 * np.pi * 780 * t) * np.exp(-t * 25)
        return (ring + noise) * 0.45
    if kind == 'ti':
        noise = np.random.default_rng(2).standard_normal(n) * np.exp(-t * 90)
        return noise * 0.25
    return np.zeros(n)


def dholak(dur, start):
    out = np.zeros(int(dur * SR))
    beat = 60 / BPM / 2  # eighth notes
    pattern = ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dha', 'na']  # keherwa
    i = 0
    while True:
        tm = start + i * beat
        if tm >= dur:
            break
        s = int(tm * SR)
        n = min(len(out) - s, int(0.5 * SR))
        k = pattern[i % 8]
        if k == 'ka':
            k = 'ti'
        out[s:s + n] += drum(k, n)[:n] * (1.15 if i % 8 == 0 else 1.0)
        i += 1
    return out * 0.32


def pluck(f, n):
    """Karplus-Strong plucked string with a sitar-like bright buzz."""
    period = int(SR / f)
    rng = np.random.default_rng(int(f))
    buf = rng.uniform(-1, 1, period)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % period]
        buf[i % period] = 0.497 * (buf[i % period] + buf[(i + 1) % period])
    out += 0.25 * np.tanh(out * 4)  # buzz (jawari)
    return out * env(n, 0.002, 0.8)


def melody(dur, start):
    # Bhupali: S R G P D. Degrees -> ratio
    r = {'S': 1, 'R': 9 / 8, 'G': 5 / 4, 'P': 3 / 2, 'D': 5 / 3, "S'": 2, "R'": 9 / 4}
    phrase = [("G", 1), ("P", 1), ("D", 1), ("S'", 2), ("D", 1), ("P", 2),
              ("G", 1), ("R", 1), ("G", 1), ("P", 2), ("G", 1), ("R", 1), ("S", 2),
              ("S", 1), ("R", 1), ("G", 1), ("P", 1), ("D", 1), ("S'", 1), ("R'", 2),
              ("S'", 1), ("D", 1), ("P", 1), ("G", 1), ("P", 3), (None, 1)]
    out = np.zeros(int(dur * SR))
    beat = 60 / BPM / 2
    tm = start
    cache = {}
    while tm < dur:
        for note, ln in phrase:
            if tm >= dur:
                break
            if note:
                f = SA * 2 * r[note]
                n = min(len(out) - int(tm * SR), int(1.2 * SR))
                if f not in cache:
                    cache[f] = pluck(f, int(1.2 * SR))
                out[int(tm * SR):int(tm * SR) + n] += cache[f][:n]
            tm += ln * beat
    return out * 0.22


def whoosh(n):
    t = np.arange(n) / SR
    noise = np.random.default_rng(5).standard_normal(n)
    # crude band sweep: moving-average lowpass with changing width
    out = np.zeros(n)
    acc = 0.0
    for i in range(n):
        a = 0.02 + 0.5 * (i / n)
        acc += a * (noise[i] - acc)
        out[i] = acc
    shape = np.sin(np.pi * t / t[-1]) ** 2
    return out * shape * 0.8


def bell(n):
    t = np.arange(n) / SR
    f = SA * 4
    return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * d) for a, m, d in [(1, 1, 2.5), (.5, 2.76, 4), (.3, 5.4, 6), (.2, 8.9, 8)]) * 0.25


def main(meta_path, out_path):
    meta = json.load(open(meta_path))
    dur, cuts = meta['duration'], meta['cuts']
    end_at = cuts[-1]
    mix = tanpura(dur) + dholak(dur, 0.0) + melody(dur, 60 / BPM * 4)
    for c in cuts:  # whoosh centred on each cut
        n = int(0.45 * SR)
        s = max(0, int((c - 0.3) * SR))
        mix[s:s + n] += whoosh(n)[:len(mix) - s] * 0.5
    s = int((end_at + 0.1) * SR)
    n = min(len(mix) - s, int(2.5 * SR))
    mix[s:s + n] += bell(n)
    # fades
    fi, fo = int(0.3 * SR), int(1.5 * SR)
    mix[:fi] *= np.linspace(0, 1, fi)
    mix[-fo:] *= np.linspace(1, 0, fo)
    mix = mix / np.max(np.abs(mix)) * 0.89
    stereo = np.stack([mix, np.roll(mix, 220) * 0.96], axis=1)  # slight width
    pcm = (stereo * 32767).astype('<i2')
    with wave.open(out_path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])

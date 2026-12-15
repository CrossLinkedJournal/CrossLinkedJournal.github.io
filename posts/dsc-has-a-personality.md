The glass transition temperature of a polymer is not a temperature. It is a rate, and the rate happens to be the one your instrument was set to. Get used to this and thermal analysis becomes much less mystical. Refuse to get used to it and you will spend years wondering why two labs cannot agree on a number.

Here is the version with no hedging: if you heat a glassy polymer, at some point the chains gain enough energy to start wriggling past each other on the timescale of your measurement. Below that point they are frozen into a disordered solid, jiggling in place. Above it they can rearrange, and the material becomes rubbery. The transition between those two behaviours is not a phase transition in any thermodynamic sense — there is no latent heat, no sharp discontinuity, only a change in slope. It is a *kinetic* event, and kinetics mean rates, and rates mean you are part of the experiment.

## The heating rate changes the answer

Run the same polystyrene three times at 5, 10 and 20 °C/min. The Tg you read off the curve will move. Higher heating rate, higher apparent Tg, typically three to five degrees across that range for a commodity polymer.

This is not instrument error. It is the material being honest. At a fast heating rate, the material has less time to rearrange at any given temperature, so it needs to reach a higher temperature before its rearrangements can keep up with the probe. You are not measuring where the transition *is*. You are measuring where the transition *is relative to how fast you asked*.

This is why every published Tg should carry its method. A number without a heating rate is a rumour. The community has half-fixed the problem with a convention — 10 °C/min, first heating discarded, second heating reported — and half-fixed problems are the most dangerous kind, because the convention hides the physics from the people who need it most.

## Three readings of the same data point

On a single DSC trace through Tg, you can extract at least three different temperatures, and they are all defensible:

1. **Onset** — where the curve departs from the glassy baseline. The most common choice on industrial data sheets, and the least physical, because it is defined by where you stopped believing the baseline was straight.
2. **Midpoint** — halfway through the step in heat capacity. The most reproducible in competent hands, because it is defined by the curve rather than by an operator's judgement.
3. **Extrapolated onset**, from the two tangents — the convention in older literature, and the one that produces numbers nobody else can reproduce because tangent placement is an art.

The spread between onset and midpoint is routinely five degrees. That is larger than most people's stated error bars, which tells you something about the error bars.

## The instrument is arguing with itself

A DSC cell has two crucibles, a reference and a sample, sitting on separate thermocouples, heated by a single furnace. The signal is a difference in heat flow, and a difference of two large numbers is always a nervous quantity. Tiny mismatches in pan mass, pan seating, contact, and the sample's own thermal conductivity all appear in the trace.

Then there is the sample itself. A 5 mg sample heats more evenly than a 20 mg sample. A powder packs differently than a film. A film cut with a punch has a different contact area than one cut with scissors. None of this is subtle: a badly seated pan can shift an apparent Tg by several degrees and produce a shoulder that looks exactly like a real transition.

And below Tg, if the material is old, you will see **enthalpy relaxation** — a small endothermic bump just under the transition, caused by the glass slowly drifting toward a lower-energy state over months at room temperature. It is real. It is not a second transition. It is the material's memory of every day it spent in the drawer, and if you anneal above Tg and quench, it vanishes.

## What to actually do

- **Report the method with the number.** Heating rate, pan type, sample mass, first or second heating. If the number is going into a paper, the method is part of the result.
- **Run a second heating.** The first heating tells you about the material's history. The second tells you about the material. Both are useful; confusing them is how Tg values get into spreadsheets wrong.
- **Calibrate with the same pan type and heating rate** you will use, using indium and something in the Tg range. A calibration at 10 °C/min does not transfer cleanly to 2 °C/min.
- **Look at the baseline before you look at the transition.** A sloped or drifting baseline will produce a perfect-looking onset that is entirely an artefact of where you drew the line.

None of this makes DSC unreliable. The instrument is extraordinarily good at what it does. What it does is measure the heat flow of a small mass of material as it is heated at a rate you chose — and the Tg is an inference from that, not a reading. The inference is where the judgement lives, and judgement is why the instrument has a personality.

Ours is nervous. So are we, when the baseline drifts.

Every plant chemist has had this conversation. A formulation works in a 25 mm lab extruder at 40 g/min. It moves to a 60 mm line at 400 kg/h, and it stops working. The temperatures are the same. The screw geometry is scaled correctly. The formulations are identical, from the same drum.

The difference is that the lab machine and the plant machine are not the same reactor, and the property that changed is not temperature or shear. It is time.

## Residence time is a distribution, not a number

Feed molecules into an extruder and they do not spend the same length of time inside. Some pass straight through the conveying zones; others linger in a kneading block, get dragged back, turn, and come out later. The time at the die is a distribution, and its width is a design variable.

For a first-order reaction — degradation, grafting, chain scission — what matters is not the mean residence time but the whole distribution:

> conversion = 1 − ∫ E(*t*) · e^(−*k t*) d*t*

*E*(*t*) is the residence time distribution. A narrow distribution and a broad distribution with the same mean give different conversions, because the exponential is convex: the late arrivals degrade disproportionately. Two extruders that agree on mean residence time and disagree on distribution will produce different materials, and the operator will report this as "the line runs hot" because that is the only knob the screen shows.

Measured distributions in twin-screw extruders are frequently wide. Trazodone or a colour tracer fed as a pulse typically comes out as a curve with a fast peak and a long tail, sometimes spanning a factor of four or five in time. That tail is where the yellowing lives.

## Shear degrades, but not uniformly

Mechanical chain scission in an extruder occurs when the shear stress exceeds the strength of a carbon–carbon bond. That threshold is not a gentle one, and it is not evenly distributed across a screw.

Kneading blocks and reverse-pitch elements generate local stresses an order of magnitude above the barrel average. Chains there break in the middle — statistically, in the middle, because that is the longest segment and therefore the most leveraged. Each scission halves the molecular weight of that chain. Do it twice and the effect on viscosity is dramatic, because viscosity scales roughly as *M*<sup>3.4</sup>.

This is why polypropylene is so sensitive to reprocessing: it is a chain-scission polymer under shear. Polyethylene, by contrast, tends toward crosslinking and long-chain branching under the same conditions, so its viscosity can *rise* on the second pass. The same machine, the same temperatures, opposite outcomes, because the mechanochemistry differs.

The practical consequence: an additive that is thermally stable can still be destroyed by shear, and an additive that is shear-stable can still be destroyed by the residence time tail. To attribute a loss to "degradation" without separating the two is to be stuck with a problem you cannot fix.

## The scale-up rule that actually holds

Geometric similarity — scaling screw diameter up while keeping *D*/*H* constant — gives you similar flow patterns. It does not give you similar residence time, because the volume scales as *D*³ while the throughput scales as *D*² or *D*²·⁵ depending on how you set screw speed. Something has to give.

The three candidates in practice:

- **Constant tip speed.** *N* ∝ 1/*D*. Preserves the peak shear stress and the mechanical degradation. Residence time gets longer, so thermal degradation gets worse.
- **Constant throughput per unit volume.** *N* ∝ *D*⁻¹ at equal filling. Similar time, different shear.
- **Constant residence time.** Usually achieved by shortening the screw or adding a devolatilisation stage, at the cost of mixing.

In a real line you pick two and compromise on the third, and the compromise is what the lab-to-plant gap is made of. Anyone who tells you there is a single scaling law for extrusion is describing one product and generalising.

## What to do before you scale

Run the tracer test on both machines. It takes an afternoon and an inline dye and it tells you more than any model:

1. **Pulse a tracer** at the feed throat and log absorbance at the die. You get *E*(*t*) with no assumptions.
2. **Feed-step a tracer** and log the response. You get the cumulative distribution and a clear read on the tail.
3. **Do it at production rate**, not at lab rate. The distribution is a function of fill, and fill is a function of rate.

Then run the same degradation-sensitive formulation through both machines at matched *E*(*t*) — you will not match it perfectly, so match the tail, since the tail dominates the damage. The result is usually that the plant line needs a shorter residence time in the hot zone and a longer one in the melt-mixing zone, which is a screw change, which is the conversation you wanted to have anyway.

The extruder is not a pipe with a heater. It is a continuous reactor with a distribution of histories, and the only honest way to scale it is to measure the distribution rather than assume it.

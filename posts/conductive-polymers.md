Polyacetylene was the promise. A polymer with a conjugated backbone that could be doped to conduct like a metal, demonstrated in 1977, awarded the Nobel Prize in 2000, and famous within a decade for being chemically incapable of surviving contact with air.

Forty-six years later, PEDOT:PSS is in commercial touchscreens, antistatic coatings, and electrochromic windows. The gap between those two sentences is the whole field, and the gap exists because of a problem that has nothing to do with conductivity.

## The doping trick, and what it costs

A conjugated polymer has alternating single and double bonds, which means delocalised π electrons along the backbone. In the neutral state those electrons are bound in the π system and the material is an insulator. Oxidise the chain — remove an electron — and you create a radical cation (a polaron) that is mobile along the chain, or reduce it and you get the same thing with an extra electron.

Doping with, say, iodine or iron(III) chloride can raise the conductivity of polyacetylene by ten orders of magnitude, up to metallic values. This is genuinely one of the great results of twentieth-century chemistry.

The cost is that a doped conjugated polymer is a **charged** chain in a lattice of counterions, and both partners are chemically reactive. The oxidised backbone is an easy target for nucleophiles and for oxygen. The counterion is mobile and can migrate. In air, polyacetylene oxidises within hours and its conductivity falls by orders of magnitude — the material is not merely unstable, it is unstable at a rate that makes device fabrication impossible.

## The stability problem has not been solved, it has been hidden

Modern conductive polymers are stable enough to use, but not because the underlying chemistry was fixed. It was routed around, three ways:

**Water-based dispersions.** PEDOT:PSS is synthesised as a dispersion of polymer particles in water, with PSS acting as both counterion and colloid stabiliser. You can coat it, dry it, and pattern it, all at room temperature, and the coated film is stable enough for a touchscreen. What you cannot do is get it to conduct as well as its chemistry suggests, because PSS is an insulator and the film is largely PSS.

**Chemical stabilisation of the backbone.** The ethylenedioxy ring on PEDOT's thiophene blocks the reactive 3- and 4-positions, which are where oxidative attack would otherwise happen. This is the single most important structural decision in the field, and it is why PEDOT survived where polyaniline and polypyrrole struggled.

**Hermetic encapsulation.** For anything where the polymer must work for a decade — an OLED, a solar cell, a display backplane — the answer is to keep oxygen and water out entirely with barrier films. The polymer is still unstable. It is just not being tested.

## The bipolaron, or why conductivity is not a linear dial

Here is the part that surprises people from a metals background. In a conjugated polymer, conductivity does not scale linearly with doping level. It rises, peaks, and then *falls*.

The reason is that charges in a conjugated chain are not free electrons in a band; they are polarons and bipolarons, and at high doping they pair up into spinless bipolarons that are less mobile than a single polaron. Beyond a certain doping level, extra oxidant disrupts the chain packing rather than adding carriers. You end up with a heavily oxidised material that is less conductive than a moderately oxidised one.

This is a genuinely non-intuitive design constraint and it means the "more doping is better" instinct from semiconductor thinking is wrong here. Optimising a conductive polymer is finding a narrow maximum, not pushing a lever to the top.

## What the numbers actually look like

Best-case doped PEDOT:PSS reaches around 1,000–4,000 S/cm with secondary dopants like ethylene glycol or DMSO, versus roughly 10⁵ for copper and 10⁴ for a mediocre metal. That is genuinely useful for antistatic, for transparent electrodes where metal would be opaque, and for flexible devices where a metal film would crack.

What it is not useful for is anything carrying real current. A conductive polymer is a material for *signals*, not for *power*, and the entire commercial field is built around that distinction. Anyone who tells you they have a conductive polymer that will replace copper is telling you about a measurement made on a single whisker under an argon atmosphere.

## Why we still care

Because a conductive polymer is the only material that can be simultaneously a conductor, a coating, a flexible film, and a photolithographically patternable surface — and because biological systems are ionic conductors, which makes conjugated polymers the natural interface for electrodes that sit on skin or in tissue.

It has an unhappy adolescence. It is getting through it by being useful in places where the alternatives are worse, rather than by being excellent in the places where metals are excellent. That is a normal way for a material to grow up, and the field is more honest about it now than it was in 1995.

The Nobel lecture is worth watching. It is also worth reading the supplementary data of any paper claiming a new conductivity record, and looking for the word "argon".

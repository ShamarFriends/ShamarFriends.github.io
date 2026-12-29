---
title: "Plasma cutter"
date: 2026-12-28
category: cad
also: [projects]
tools: ["Fusion"]
cover: ./plasma-cutter.png
model: /models/plasma.glb
---

This project started about a year ago, when a friend of mine had some extrusion lying around and we were trying to start a small machine shop out of a little storage unit. I wanted to make a low-cost plasma cutter so we could do job work for my local university, or anyone else who needed it.

It needed to be really affordable, and I noticed that a big part of the cost, especially on a large-format plasma cutter, was the custom parts and the rack and pinion setup. My budget was around $1,000 to $1,500. After about a year of working on it off and on, I have it priced out at around $1,300 to $1,500.

The biggest thing that cut the price is that it's mostly 3D printed. Whatever I could print, I printed, and that includes the racks and pinions. I designed them, ran stress tests on them and built a test bench where a stepper motor just drives them back and forth. They made it through 1,000 hours of that without developing much backlash.

![Close-up of a printed pinion meshing with a printed rack](./plasma/rack.png)

A big reason is that they're designed to be made from nylon. It's tough, it handles wear and impact well, and it has naturally low friction, so it's sort of self-lubricating. That means the teeth glide against each other without relying on grease, which is nice around a machine that throws off dust and slag.

Heat was another concern, since a plasma cutter produces a lot of it. I designed spoil boards that cover the racks, so any flying slag lands on the board instead. They slide on and off, so they're easy to replace.

![Replaceable guard panels running along the side rail, hung on slotted screw holes](./plasma/guards.png)

I saved money in other places too. Instead of a traditional water table, I'm using chafing dishes from Walmart to hold the water, which costs about $30 for the whole set instead of a couple hundred dollars.

![Chafing dish pans under the cutting slats](./plasma/water.png)

The base is two inexpensive Uline tables for around $150, compared to the $500 or more I was looking at for a sheet metal cutting table.

![The two tables that make up the base](./plasma/tables.png)

It also has a premium feature that a lot of low-cost plasma cutters don't: material locating. The torch is spring loaded, so it can find the material by pressing the nozzle against it and set its height from there. It's also a big machine for the price, and in my simulations it's sturdier than comparable ones.

![Spring loaded torch holder on the Z axis](./plasma/torch.png)

I'm in the final stages of the CAD design. I think it's almost perfect, but I still need to build it for real. I also want to bring the price down further, maybe with different extrusion sizes, fewer linear rails or an even cheaper set of tables, so more people can build one in their garage.

I want to write build manuals for it, similar to a Voron project, so people can get access to this technology at a very affordable price. Down the road I'm also thinking about a laser attachment, though that means taking eye protection and other safety measures into account.

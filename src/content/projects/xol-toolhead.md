---
title: "XOL toolhead redesign"
date: 2026-12-27
category: cad
also: [projects]
tools: ["Fusion"]
cover: ./zoliath-toolhead.png
model: /models/toolhead.glb
---

This is one of my more recent side projects, built for my Voron 2.4, and it's a funny story about how little things turn into big things.

![The finished toolhead seen from the front, mounted on my Voron 2.4](./xol/photo-front.jpg)

XOL is a popular toolhead in the open source community, though not as popular as it used to be. I really like its features, but it doesn't hold up well to modern configurations. I essentially had to redesign the whole toolhead from scratch to fit what I needed from it. Taking someone else's design and adapting it into something more modern turned out to be a challenging and fun project.

![The redesigned one-piece toolhead body](./xol/body.png)

## Filament cutter

One of the things I added is a filament cutter. There really isn't a good open source one for XOL. There are some options out there, but most are either very ugly or work very inconsistently. I used a side mounted cutter based on the ones in Bambu Lab printers. It's really handy for automatic filament changers, or any system that makes loading and unloading the printer easier.

![Side of the finished toolhead showing the purple filament cutter lever](./xol/photo-cutter.jpg)

## Cartographer probe mount

Next, I adapted a Cartographer eddy current probe to the toolhead. That took a lot of resizing and a custom mount.

![The custom mount holding the Cartographer probe](./xol/probe.png)

## Cheaper, easier to find parts

I redesigned the unibody to take a different size of LED and different toolhead fans. Both changes make it cheaper to build and the parts easier to get.

![Front of the toolhead with its fan and LED faceplate](./xol/front.png)

## A more modern hot end

I also had to change the length of the toolhead and how it mounts so it could take a more modern hot end that it didn't support before.

![Side view of the hot end seated in the toolhead](./xol/hotend.png)

The fan ducts had to be redesigned to fit too, and shortened a bit.

![The shortened fan ducts around the hot end](./xol/ducts.png)

## Where it's at

What started as a small refit turned into a full toolhead redesign that brings it up to more modern standards, and my own contribution back to open source. It was honestly pretty difficult, and it took a lot of iterations to get it to where it is today, working quite well.

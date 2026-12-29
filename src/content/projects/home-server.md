---
title: "My home server"
date: 2026-12-28
category: homelab
also: [projects]
tools: ["Ubuntu Server", "Jellyfin", "Pi-hole"]
thumb: ./server/thumb.png
---

My home lab is really more of a server. Right now it's a Minecraft server and a personal NAS for myself.

## Minecraft server

I've been maintaining a Minecraft server for around a year now. It runs on Ubuntu Server and supports up to 15 players at once, which is impressive for the hardware inside it.

<img class="logo" src="/logos/ubuntu-linux.svg" alt="Ubuntu logo" />

I have automatic backups running. The primary drive keeps the recent backups, and older ones get moved automatically to a second drive for long-term storage, which I also use for my NAS.

## The hardware, and the failing RAM

The server is an old PC I got from my cousin. With current RAM prices, everything computer related is expensive, and one challenge with this machine was that its RAM was going bad. Certain bits weren't behaving properly, and we kept having consistent crashes.

![My server, a black and purple PC tower with a network switch on top](./server/photo.jpg)

Funny enough, my operating systems class covered how RAM works and how to get around a problem like this by partitioning off parts of it. I ran a thorough RAM test, found out which section was failing and partitioned it off. With 64 GB of RAM in there, I basically saved myself upwards of $400. I identified the problem, fixed it, and the server has been able to keep running and stay stable.

## What else it runs

I've also used it to stream my own media. I started out with Plex and eventually moved over to Jellyfin.

<img class="logo" src="/logos/jellyfin.svg" alt="Jellyfin logo" />

It runs a small home VPN, and Pi-hole as a network-wide ad blocker.

<img class="logo" src="/logos/pi-hole.svg" alt="Pi-hole logo" />

Through all of this I learned a lot of Linux commands and how to get around Linux, how to set up a NAS, a home VPN and media servers.

## Where I want to take it

I definitely want to expand it, but as a struggling college student I don't have all the money in the world, especially with the way computer prices are going. Down the road I'd like to:

- set up more complex firewalls and network protection
- add more switches and build a more sophisticated server rack
- get a bigger NAS with more storage
- host my own email and replacements for Google's suite of apps, to break away from subscriptions

If anyone knows me, they know I'm not a big fan of subscriptions.

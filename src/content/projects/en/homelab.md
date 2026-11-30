---
locale: en
key: homelab
file: homelab.yml
folder: systems
tech: Docker
year: "ongoing"
order: 2
title: "Self-hosted homelab"
tags: ["Raspberry Pi 5", "Docker Compose", "Caddy", "Pi-hole", "VPN", "Swift"]
---

A Raspberry Pi 5 running containerised services with Docker Compose: Pi-hole as a DNS sinkhole and a self-hosted media service. Remote access only through VPN, with a Caddy reverse proxy serving all inbound traffic over HTTPS. A workstation (RTX 2080 Ti, 64 GB RAM) is powered on remotely via Wake-on-LAN, and a native iOS client written in Swift consumes the media service REST API.

---
locale: it
key: homelab
file: homelab.yml
folder: systems
tech: Docker
year: "in corso"
order: 2
title: "Homelab self-hosted"
tags: ["Raspberry Pi 5", "Docker Compose", "Caddy", "Pi-hole", "VPN", "Swift"]
---

Raspberry Pi 5 con servizi containerizzati in Docker Compose: Pi-hole come DNS sinkhole e un servizio multimediale self-hosted. Accesso remoto solo tramite VPN e reverse proxy Caddy che serve tutto il traffico in ingresso su HTTPS. Una workstation (RTX 2080 Ti, 64 GB di RAM) si accende da remoto via Wake-on-LAN, e un client iOS nativo in Swift consuma le API REST del servizio multimediale.

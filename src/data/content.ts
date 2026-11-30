import type { Locale } from '../i18n/ui';

type L<T> = Record<Locale, T>;

export const idFields: L<[string, string][]> = {
  it: [
    ['uid', 'gvnlnz'],
    ['ruolo', 'backend & infrastruttura'],
    ['laurea', 'informatica 99/110 · unife'],
    ['studi', 'magistrale cybersecurity'],
    ['lingue', 'it madrelingua · en b2 · es a2'],
    ['stato', 'borsista di ricerca · unife']
  ],
  en: [
    ['uid', 'gvnlnz'],
    ['role', 'backend & infrastructure'],
    ['degree', 'computer science 99/110 · unife'],
    ['studying', 'msc cybersecurity'],
    ['languages', 'it native · en b2 · es a2'],
    ['status', 'research fellow · unife']
  ]
};

export const statusStrip: L<[string, string][]> = {
  it: [
    ['stato', 'disponibile per stage e freelance'],
    ['base', 'Ferrara, Italia'],
    ['fuso', 'CET - UTC+01:00'],
    ['ora locale', '']
  ],
  en: [
    ['status', 'open to internships and freelance'],
    ['base', 'Ferrara, Italy'],
    ['tz', 'CET · UTC+01:00'],
    ['local time', '']
  ]
};

export const phrases: L<string[]> = {
  it: ['Backend e infrastruttura', 'Python, Laravel, Node.js, Docker, Linux', 'Cybersecurity: web e network', 'Homelab self-hosted e LLM locali'],
  en: ['Backend and infrastructure', 'Python, Laravel, Node.js, Docker, Linux', 'Cybersecurity: web and network', 'Self-hosted homelab and local LLMs']
};

export const aboutParagraphs: L<string[]> = {
  it: [
    'Studente magistrale in Cybersecurity all’Università di Ferrara, dopo la triennale in Informatica (99/110) e un diploma in sistemi informativi aziendali. Da dicembre 2026 sono borsista di ricerca al Dipartimento di Matematica e Informatica, dove analizzo sistemi e-commerce all’interno di sistemi gestionali complessi.',
    'Da settembre 2025 ad aprile 2026 ho sviluppato, in tirocinio, un e-commerce di metalli preziosi a microservizi (Laravel, Python, MySQL, Docker) con un servizio di customer care basato su LLM locali. Nel 2026 ho completato CyberChallenge.IT: web security, network security e sistemi Linux, con oltre 30 challenge affrontate con Burp Suite, Wireshark e Docker.',
    'A casa gestisco un homelab self-hosted e, quando scrivo codice per conto mio, tendo a scendere di livello: un’implementazione del protocollo RESP utilizzato da Redis per l’encoding dei messaggi, un compressore di file, ricostruzione della libreria standard C da zero. Tutto per vedere come funzionano le cose sotto le astrazioni che uso ogni giorno.'
  ],
  en: [
    'An MSc student in Cybersecurity at the University of Ferrara, after a BSc in Computer Science (99/110) and a diploma in business information systems. Since December 2026 I have held a research fellowship at the Department of Mathematics and Computer Science, analysing e-commerce systems within complex management systems.',
    'From September 2025 to April 2026, as an intern, I built a precious-metals e-commerce with a microservices architecture (Laravel, Python, MySQL, Docker) and a customer-care service running local LLMs. In 2026 I completed CyberChallenge.IT: web security, network security and Linux systems, with 30+ challenges tackled using Burp Suite, Wireshark and Docker.',
    'At home I run a self-hosted homelab, and when I write code on my own time I tend to go down a level: a RESP protocol implementation (Redis encoding), a file compressor, libc functions rebuilt from scratch. All to see how things work beneath the abstractions I use every day.'
  ]
};

export const principles: L<[string, string, string][]> = {
  it: [
    ['01', 'Dal database al deploy', 'Mi interessa il sistema completo: schema, API, container, rete, deploy.'],
    ['02', 'Un livello più sotto', 'Scrivo C nel tempo libero: Redis, compressione, libc. Per capire cosa c\u2019è sotto il framework.'],
    ['03', 'Cerco di pensare come un attaccante', 'Le stesse applicazioni che costruisco le testo con strumenti che verificano la loro sicurezza.']
  ],
  en: [
    ['01', 'From database to deploy', 'I care about the whole system: schema, API, containers, network, deploy. Not a single layer.'],
    ['02', 'One level down', 'I write C in my spare time: Redis, compression, libc. To understand what sits under the framework.'],
    ['03', 'I like to think like an attacker', 'I test the same applications I build with tools that verify the security of those.']
  ]
};

export const stackRoles: L<[string, string, string][]> = {
  it: [
    ['build', 'Costruire', 'Python, PHP/Laravel, Node.js, FastAPI, MySQL'],
    ['ship', 'Mettere in produzione', 'Linux, Docker Compose, Podman, Caddy, VPN, SSH, Git'],
    ['test', 'Testare', 'Burp Suite, Wireshark, Nmap, Ghidra, gdb, penetration testing, exploit Python'],
    ['secure', 'Proteggere', 'RBAC, OIDC, OAuth 2.0, MFA/TOTP, TLS/PKI, WireGuard, firewall, hardening Linux'],
    ['learn', 'Sperimentare', 'Homelab, Ollama, PyTorch, Scikit-learn, NumPy']
  ],
  en: [
    ['build', 'Build', 'Python, PHP/Laravel, Node.js, FastAPI, MySQL'],
    ['ship', 'Ship', 'Linux, Docker Compose, Podman, Caddy, VPN, SSH, Git'],
    ['test', 'Testing', 'Burp Suite, Wireshark, Nmap, Ghidra, gdb, penetration testing, Python exploits'],
    ['secure', 'Secure', 'RBAC, OIDC, OAuth 2.0, MFA/TOTP, TLS/PKI, WireGuard, firewall, Linux hardening'],
    ['learn', 'Experiment', 'Homelab, Ollama, PyTorch, Scikit-learn, NumPy']
  ]
};

export const yamlLines: { text: string; key?: boolean }[] = [
  { text: 'stack:', key: true },
  { text: '  languages: [python, c, java, php,' },
  { text: '              javascript, typescript, swift,' },
  { text: '              bash, sql]' },
  { text: '  backend:   [laravel, node, fastapi, rest,' },
  { text: '              jwt, mysql]' },
  { text: '  infra:     [linux, docker, compose, podman,' },
  { text: '              caddy, vpn, git, github, ssh]' },
  { text: '  security:' },
  { text: '    tools:    [burp-suite, wireshark, nmap,' },
  { text: '               ghidra, gdb]' },
  { text: '    web:      [owasp-top-10, sqli, xss, csrf,' },
  { text: '               ssrf, idor]' },
  { text: '    identity: [rbac, oidc, oauth2, mfa/totp,' },
  { text: '               jwt]' },
  { text: '    network:  [firewall, tls/pki, wireguard,' },
  { text: '               linux-hardening]' },
  { text: '    concepts: [pentest, cryptography,' },
  { text: '               threat-modeling,' },
  { text: '               buffer-overflow]' },
  { text: '  ml:        [ollama, pytorch, scikit-learn,' },
  { text: '              numpy, matplotlib, seaborn]' },
  { text: ' ' },
  { text: 'lang:', key: true },
  { text: '  italiano:  madrelingua' },
  { text: '  english:   b2' },
  { text: '  español:   a2' }
];

export type TimelineEntry = {
  tag: string;
  org: string;
  role: string;
  period: string;
  body: string;
  tags: string[];
};

export const timeline: L<TimelineEntry[]> = {
  it: [
    {
      tag: 'HEAD · now',
      org: 'Università degli Studi di Ferrara · DMI',
      role: 'Borsista di ricerca',
      period: 'Dic 2026 → oggi',
      body: 'Borsa di ricerca assegnata tramite selezione (Sel. 06/2026/BR) dal Dipartimento di Matematica e Informatica. Tema: analisi di sistemi e-commerce all’interno di sistemi gestionali complessi.',
      tags: ['Ricerca', 'E-commerce', 'Sistemi gestionali']
    },
    {
      tag: '2026.09',
      org: 'Università degli Studi di Ferrara',
      role: 'Laurea Magistrale in Cybersecurity',
      period: 'Set 2026 → oggi',
      body: '',
      tags: ['Cybersecurity']
    },
    {
      tag: '2026.07',
      org: 'Università degli Studi di Ferrara',
      role: 'Laurea Triennale in Informatica (L-31) · 99/110',
      period: 'Ott 2023 → Lug 2026',
      body: 'Tesi: “Design and implementation of an intelligent system for e-commerce and customer care in the trading of precious materials”.',
      tags: ['OOP', 'LLMs', 'AI', 'Linux/UNIX', 'Java', 'Python', 'Machine Learning', 'SysAdmin', 'Web', 'Databases']
    },
    {
      tag: '2026.05',
      org: 'CyberChallenge.IT',
      role: 'Percorso formativo · Università di Ferrara',
      period: 'Feb 2026 → Mag 2026',
      body: 'Formazione nazionale intensiva su web security, network security e sistemi Linux. Oltre 30 challenge con Burp Suite, Wireshark e Docker; exploit in Python per SQL injection e XSS.',
      tags: ['Burp Suite', 'Wireshark', 'Docker', 'Python', 'Linux']
    },
    {
      tag: '2026.04',
      org: 'Università degli Studi di Ferrara',
      role: 'Tirocinio curricolare · Full stack & AI integration',
      period: 'Set 2025 → Apr 2026',
      body: 'E-commerce di metalli preziosi a microservizi (Laravel, Python 3, MySQL), ogni servizio in un container Docker. Single sign-on OIDC con Authentik e customer care AI con LLM locali via Ollama, esposto al backend Laravel tramite API REST in FastAPI. Il lavoro è la base della tesi triennale.',
      tags: ['Laravel', 'Python', 'FastAPI', 'MySQL', 'Docker', 'Authentik', 'Ollama']
    },
    {
      tag: '2023.06',
      org: 'ITE V. Bachelet',
      role: 'Diploma in sistemi informativi aziendali',
      period: 'Set 2018 → Giu 2023',
      body: '',
      tags: ['Contabilità aziendale', 'PHP', 'C++', 'Microsoft Access', 'Excel']
    }
  ],
  en: [
    {
      tag: 'HEAD · now',
      org: 'University of Ferrara · DMI',
      role: 'Research fellow',
      period: 'Dec 2026 → today',
      body: 'Research fellowship awarded through selection (Sel. 06/2026/BR) by the Department of Mathematics and Computer Science. Topic: analysis of e-commerce systems within complex management systems.',
      tags: ['Research', 'E-commerce', 'Management systems']
    },
    {
      tag: '2026.09',
      org: 'University of Ferrara',
      role: 'MSc in Cybersecurity',
      period: 'Sep 2026 → today',
      body: '',
      tags: ['Cybersecurity']
    },
    {
      tag: '2026.07',
      org: 'University of Ferrara',
      role: 'BSc in Computer Science (L-31) · 99/110',
      period: 'Oct 2023 → Jul 2026',
      body: 'Thesis: “Design and implementation of an intelligent system for e-commerce and customer care in the trading of precious materials”.',
      tags: ['OOP', 'LLMs', 'AI', 'Linux/UNIX', 'Java', 'Python', 'Machine Learning', 'SysAdmin', 'Web', 'Databases']
    },
    {
      tag: '2026.05',
      org: 'CyberChallenge.IT',
      role: 'Training programme · University of Ferrara',
      period: 'Feb 2026 → May 2026',
      body: 'Intensive national training on web security, network security and Linux systems. 30+ challenges with Burp Suite, Wireshark and Docker; Python exploits for SQL injection and XSS.',
      tags: ['Burp Suite', 'Wireshark', 'Docker', 'Python', 'Linux']
    },
    {
      tag: '2026.04',
      org: 'University of Ferrara',
      role: 'Curricular internship · Full stack & AI integration',
      period: 'Sep 2025 → Apr 2026',
      body: 'A precious-metals e-commerce with a microservices architecture (Laravel, Python 3, MySQL), each service in a Docker container. OIDC single sign-on with Authentik and an AI customer-care service running local LLMs via Ollama, exposed to the Laravel backend through a FastAPI REST API. The work became the basis of the BSc thesis.',
      tags: ['Laravel', 'Python', 'FastAPI', 'MySQL', 'Docker', 'Authentik', 'Ollama']
    },
    {
      tag: '2023.06',
      org: 'ITE V. Bachelet',
      role: 'Diploma in Business Information Systems',
      period: 'Sep 2018 → Jun 2023',
      body: '',
      tags: ['Corporate accounting', 'PHP', 'C++', 'Microsoft Access', 'Excel']
    }
  ]
};

export const bootLines: L<string[]> = {
  it: [
    '[ 15% ]   profilo ............ lorenzo gaviani',
    '[ 35% ]   progetti/ .......... 6 file',
    '[ 50% ]   stack.yaml ......... 5 ruoli',
    '[ 75% ]   security ........... burp, wireshark',
    '[ 100% ]  benvenuto'
  ],
  en: [
    '[ 15% ]   profile .......... lorenzo gaviani',
    '[ 35% ]   projects/ ........ 6 files',
    '[ 50% ]   stack.yaml ....... 5 roles',
    '[ 75% ]   security ......... burp, wireshark',
    '[ 100% ]  welcome'
  ]
};

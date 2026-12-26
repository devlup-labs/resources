# Cybersecurity

[All categories](../README.md)

## 1. Computer Networking

- [Computer Networks Full Course in 1 Hour](https://youtube.com/playlist?list=PLIhvC56v63IJVXv0GJcl9vO5Z6znCVb1P) - Review network layers and addressing.
- [Networking for Hackers – Common Network Protocols](https://youtu.be/p3vaaD9pn9I) - Compare common protocols.
- [Cloudflare Learning Center (short articles on DNS, HTTPS, DDoS, OSI)](https://www.cloudflare.com/learning/) - Look up DNS, HTTPS, DDoS and OSI concepts.

### Review checklist

- OSI vs TCP/IP model: what happens at each layer
- IP vs MAC address, public vs private IP, subnet mask / CIDR (basic)
- TCP vs UDP, the 3-way handshake, and what a port is
- Common ports: 21, 22, 23, 25, 53, 80, 110, 143, 443, 3389
- How DNS resolution works, and the A, AAAA, CNAME and MX records
- DHCP (DORA), ARP, NAT, and basic routing
- HTTP methods and status codes, and HTTP vs HTTPS
- Basic network attacks: sniffing, MITM, ARP spoofing, DNS spoofing, SYN flood, port scanning

---

## 2. CVEs & Vulnerability Basics

- [CVE.org](https://www.cve.org/) - Find public vulnerability records.
- [NIST NVD](https://nvd.nist.gov/) - Read affected versions and severity data.
- [MITRE CWE](https://cwe.mitre.org/) - Identify software weakness categories.
- [CVSS User Guide](https://www.first.org/cvss/user-guide) - Interpret severity scores.
- Practice reading real entries: CVE-2021-44228 (Log4Shell) and CVE-2017-12615 (Apache Tomcat)

### Review checklist

- CVE vs CWE vs CVSS vs NVD: what each is for
- CVSS base metrics (attack vector, complexity, privileges required, user interaction, CIA impact) and the severity ranges (Low / Medium / High / Critical)
- Zero-day, PoC, exploit, patch
- Given a CVE description, identify: **affected software → vulnerability → attack vector → required conditions → impact → affected versions / fix**

---

## 3. Cybersecurity Fundamentals

- [Introduction to Cyber Security – Simplilearn](https://youtu.be/z5nc9MDbvkw) - Review basic security concepts.

### Review checklist

- CIA triad
- Threat vs vulnerability vs risk
- Authentication vs authorization (and MFA)
- Encryption vs hashing vs encoding
- Malware types: virus, worm, trojan, ransomware, spyware
- Phishing, social engineering, DoS vs DDoS
- Firewall vs IDS vs IPS
- Defence in depth, least privilege, logging and monitoring, incident response phases

---

## 4. Linux & Bash

- [Linux Basics](https://youtube.com/playlist?list=PLIhvC56v63IJIujb5cyE13oLuyORZpdkL) - Learn shell commands and permissions.
- [Linux Journey (read the Grasshopper and Novice levels)](https://linuxjourney.com/) - Read the Grasshopper and Novice levels.

### Review checklist

- What these do: `ls cd pwd cp mv rm cat head tail grep find chmod chown ps kill`
- Pipes (`|`), redirection (`> >> <`) and environment variables
- File permissions: read `rwx` and octal (e.g. what does `chmod 755` mean), and SUID
- Root vs normal user, `sudo`, and the purpose of `/etc/passwd`, `/etc/shadow`, `/var/log`, `/tmp`
- Read a 3–5 line Bash script (if / for) and say what it does

---

## 5. Web Security

- [OWASP Top 10](https://owasp.org/www-project-top-ten/) - Review common web application risks.
- PortSwigger Web Security Academy (read the explanations only, skip the labs)
  - [SQL Injection](https://portswigger.net/web-security/sql-injection) - Study query parameterization.
  - [XSS](https://portswigger.net/web-security/cross-site-scripting) - Review safe output handling.
  - [Access Control](https://portswigger.net/web-security/access-control) - Understand authorization checks.
  - [SSRF](https://portswigger.net/web-security/ssrf) - Review server-side request boundaries.
  - [OS Command Injection](https://portswigger.net/web-security/os-command-injection) - Understand shell input risks.

### Review checklist

- What each of SQLi, XSS, Broken Access Control, SSRF, Command Injection and Security Misconfiguration is
- How each one happens (one line) and the main prevention (one line)

---

## 6. Cryptography - Basics

- [Khan Academy – Cryptography](https://www.khanacademy.org/computing/computer-science/cryptography) - Review encryption and hashing concepts.
- Or any one short intro video covering the points below

### Review checklist

- Encryption vs hashing; symmetric vs asymmetric
- AES, RSA and Diffie-Hellman (what they do, not the math)
- Digital signatures, public/private keys, and who uses which key for encrypting vs signing
- Hashing and passwords: salting, and brute force vs rainbow tables
- How HTTPS/TLS works at a high level: certificates, CAs, handshake → session key
- Base64 encoding and the XOR bitwise operation
- Awareness only: why quantum computers threaten RSA/ECC, and what "post-quantum cryptography" means

**No advanced cryptographic mathematics is required.**

---

## 7. Python & Scripting

- [Python for Beginners](https://youtu.be/vLqTf2b6GZw) - Refresh Python syntax if needed.
- [Python socket HOWTO](https://docs.python.org/3/howto/sockets.html) - Read about socket communication.
- [Python regex HOWTO](https://docs.python.org/3/howto/regex.html) - Practice matching patterns in text.

### Review checklist

- Read a short Python snippet and predict its output (loops, functions, lists/dicts, file handling)
- What `requests`, `socket`, `subprocess`, `re` and `base64` are used for
- Encode and decode Base64 / hex

---

## 8. C & Basic System Knowledge

- [OWASP – Buffer Overflow](https://owasp.org/www-community/vulnerabilities/Buffer_Overflow) - Learn how bounds checks protect memory.

### Review checklist

- Stack vs heap, and process memory layout
- What a buffer overflow is and why unsafe functions like `gets` and `strcpy` cause it
- What a segmentation fault is
- What a process and a system call are

**No exploitation or reverse engineering is required.**

---

## Additonal Practice

- [OverTheWire Bandit (Linux practice)](https://overthewire.org/wargames/bandit/) - Practice Linux basics.
- [OverTheWire Natas (Web Security)](https://overthewire.org/wargames/natas/) - Review web security challenges.
- [PortSwigger Basic Labs](https://portswigger.net/web-security/all-labs) - Browse optional exercises after the theory review.

---

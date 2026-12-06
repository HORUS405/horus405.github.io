#!/usr/bin/env bash
# ==============================================================================
# HORUS405 GitHub Profile & Repository Metadata Organizer
# ------------------------------------------------------------------------------
# Run this script AFTER authenticating the GitHub CLI:
#   gh auth login -h github.com
#   bash scripts/apply-github-metadata.sh
# ==============================================================================
set -euo pipefail

echo "[1/4] Verifying GitHub CLI authentication..."
gh auth status

echo ""
echo "[2/4] Updating GitHub profile bio, location, blog, and X/Twitter..."
gh api --method PATCH /user \
  -f name="Ahmed Khaled" \
  -f bio="Engineering Student (Alexandria Univ.) · Security Researcher · Low-Level Systems, Embedded Hardware & Autonomous Robotics (HORUS405)" \
  -f location="Alexandria, Egypt" \
  -f blog="https://horus405.github.io" \
  -f twitter_username="Horus405" \
  --silent
echo "  OK: Profile updated."

echo ""
echo "[3/4] Updating repository descriptions, homepages, and topics..."

update_repo() {
  local repo="$1"
  local desc="$2"
  local homepage="$3"
  shift 3
  local topics=("$@")

  echo "  -> HORUS405/${repo}"
  if [ -n "$homepage" ]; then
    gh repo edit "HORUS405/${repo}" --description "$desc" --homepage "$homepage"
  else
    gh repo edit "HORUS405/${repo}" --description "$desc"
  fi

  local topic_args=()
  for t in "${topics[@]}"; do
    topic_args+=(--add-topic "$t")
  done
  if [ "${#topic_args[@]}" -gt 0 ]; then
    gh repo edit "HORUS405/${repo}" "${topic_args[@]}"
  fi
}

update_repo "chip-8" \
  "Interpretive 8-bit CHIP-8 virtual machine & emulator written in C11 with SDL2 graphics and test ROM suite" \
  "https://horus405.github.io/projects/chip8-emulator-c" \
  c emulator chip-8 virtual-machine sdl2 systems-programming

update_repo "MARS-OPS" \
  "Object-oriented Java simulation of an autonomous Mars research colony with crew, robotics, facilities, resources, and emergencies" \
  "https://horus405.github.io/projects/mars-ops-colony-simulator" \
  java simulation oop autonomous-systems state-machine

update_repo "Bank-Management-System" \
  "Modular C financial account and transaction management system across 8 compilation units with flat-file persistence" \
  "https://horus405.github.io/projects/c-bank-management-system" \
  c systems-programming data-structures cli file-io

update_repo "AutoRat" \
  "Python bug bounty reconnaissance automation pipeline (ASN/CIDR, Wayback/JS, crt.sh, Subfinder, Amass, httprobe, Aquatone)" \
  "https://horus405.github.io/projects/autorat-recon-automation" \
  python bug-bounty reconnaissance security-tools automation

update_repo "Nuclei_Radar" \
  "Automated collector and YAML aggregator for 140+ community Nuclei vulnerability detection template repositories" \
  "https://horus405.github.io/projects/nuclei-radar-aggregator" \
  python nuclei security-tools vulnerability-scanning bug-bounty

update_repo "zinad-intern-dockerTask" \
  "Multi-container Flask microservices networking lab communicating over an isolated Docker Compose bridge network" \
  "https://horus405.github.io/projects/docker-flask-microservices-lab" \
  docker docker-compose python flask microservices alpine

update_repo "Gamified-cyber-security-Batman-theme" \
  "The Bat Cave — Batman-themed gamified Obsidian vault for tracking CTF quests, bug bounty cases, CVE R&D, and engineering build logs" \
  "https://horus405.github.io/projects/bat-cave-cybersecurity-vault" \
  obsidian cybersecurity productivity ctf bug-bounty knowledge-management

update_repo "horus405.github.io" \
  "Technical security research blog — binary exploitation, reverse engineering, Linux internals, and Hack The Box write-ups" \
  "https://horus405.github.io/" \
  jekyll cybersecurity reverse-engineering binary-exploitation writeups

update_repo "CVES_Analysis" \
  "Structured repository for CVE root-cause analysis, binary diffing notes, and reproducible PoC lab research" \
  "https://horus405.github.io/security" \
  cve vulnerability-research binary-exploitation reverse-engineering security

update_repo "Ecommerce-Django" \
  "Early Django e-commerce storefront prototype with cart and checkout templates (2021 learning project)" \
  "" \
  python django ecommerce web-development

update_repo "Hydra-405" \
  "Legacy 2021 PyQt5 Linux desktop GUI for media metadata and subtitle lookup with webtorrent-cli" \
  "" \
  python pyqt5 desktop-app legacy

update_repo "Shakalo_game" \
  "Legacy 2021 Pygame 2D Space-Invaders-style arcade shooter (first Python game project)" \
  "" \
  python pygame game-development legacy

echo ""
echo "[4/4] Archiving empty placeholder repositories (Playstation-cafe, Blog, C-C-Projects)..."
for empty_repo in "Playstation-cafe" "Blog" "C-C-Projects"; do
  echo "  -> Archiving HORUS405/${empty_repo}"
  gh repo archive "HORUS405/${empty_repo}" --yes || true
done

echo ""
echo "All GitHub metadata updates complete!"
echo "Recommended final manual step on GitHub.com (Customize your pins):"
echo "  Pin these 6 repositories on https://github.com/HORUS405:"
echo "    1. chip-8"
echo "    2. MARS-OPS"
echo "    3. Bank-Management-System"
echo "    4. AutoRat"
echo "    5. Nuclei_Radar"
echo "    6. Gamified-cyber-security-Batman-theme (or zinad-intern-dockerTask)"

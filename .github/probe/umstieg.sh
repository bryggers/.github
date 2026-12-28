#!/usr/bin/env bash
# Vorhandene Konten und Schlüssel beim Umstieg auf die gemeinsame Installation.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
cd "$(mktemp -d)"
umask 077
app=$1
case "$app" in
  pleje) repo=bryggers/pleje; alt=0.3.0; port=3100 ;;
  styr) repo=sty-re/styr; alt=0.2.0; port=3000 ;;
  vink) repo=bryggers/vink; alt=0.4.6; port=3300 ;;
  kvit) repo=bryggers/kvit; alt=0.8.0; port=3400 ;;
  *) exit 1 ;;
esac
url=http://localhost:$port
git clone -q --depth 1 --branch "v$alt" "https://github.com/$repo.git" vorher
cd vorher/docker
echo "ORIGIN=$url" > .env
if test "$app" = vink; then
  # Beim letzten Release baute die Compose-Datei Vink noch selbst.
  echo "VINK_PORT=$port" >> .env
else
  echo "${app^^}_IMAGE=ghcr.io/$repo:$alt" >> .env
fi
docker compose up -d --wait --wait-timeout 240
if test "$app" = kvit; then
  (cd ../app && exec env ARCHIV=klein WELT_ADRESSE=0.0.0.0 node --experimental-strip-types werkzeuge/probewelt/server.ts) > ../welt.log 2>&1 &
  papier=$!
  trap 'kill "$papier" 2>/dev/null || true' EXIT
  curl -sS --retry 8 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:59110/
  link=$(docker compose exec -T kvit cat /tmp/kvit-einrichten)
  test "${link%#*}" = "$url/einrichten"
  curl -fsS -o /dev/null -H "Origin: $url" -H 'Accept: text/html' \
    --data-urlencode "code=${link#*#}" --data 'adresse=http://host.docker.internal:59110&token=probewelt&lesen=an' "$url/einrichten"
  unset link
  anmelden() {
    local ziel
    ziel=$(curl -fsSL -o /dev/null -w '%{url_effective}' -b '' -H "Origin: $url" -H 'Accept: text/html' \
      --data 'benutzername=anna&passwort=probewelt&weiter=/neu' "$url/anmelden")
    test "$ziel" = "$url/neu"
    test "$(docker compose exec -T db psql -X -At -U kvit -d kvit -c "select wert from merker where name='paperless_lesemodus'")" = an
  }
  anmelden
else
  curl -fsS -o /dev/null -H "Origin: $url" -H 'Accept: text/html' \
    --data 'anzeigename=Anna&benutzername=anna&passwort=ein-langes-passwort&passwort_wiederholt=ein-langes-passwort' "$url/einrichten"
fi
bestand() {
  docker compose exec -T db psql -X -At -U "$app" -d "$app" -c "select id from benutzer where benutzername='anna'"
  docker compose exec -T "$app" sha256sum /geheim/vapid.json /geheim/db_passwort
}
bestand > ../vorher.txt
test "$(wc -l < ../vorher.txt)" = 3
curl -fsSL "https://raw.githubusercontent.com/$repo/main/docker/docker-compose.yml" -o docker-compose.yml
echo "ORIGIN=$url" > .env
docker compose up -d --wait --wait-timeout 240
if test "$app" = kvit; then
  docker compose exec -T kvit test ! -e /tmp/kvit-einrichten
  anmelden
  echo 'Anmeldung mit Paperless und gespeicherter Lesemodus nach dem Umstieg geprüft.'
fi
bestand > ../nachher.txt
cmp -s ../vorher.txt ../nachher.txt
docker compose exec -T "$app" node -p "require('./package.json').version"
echo "Konto und Schlüssel von $app $alt übernommen."

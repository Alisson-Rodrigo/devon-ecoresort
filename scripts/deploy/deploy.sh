#!/bin/bash
# Instalado como root; a chave do Actions só pode chamar este comando.
set -euo pipefail
umask 022
[[ $EUID == 0 && $# == 1 && $1 =~ ^[a-f0-9]{40}$ ]] || exit 2
exec 9>/run/lock/devon-deploy.lock
flock -w 300 9
revision=$1
release="/var/www/devon-releases/ci-$revision-$(date +%s)"
workspace=$(mktemp -d /var/tmp/devon-deploy.XXXXXX)
override=/etc/systemd/system/devon-ecoresort.service.d/release.conf
current=/var/www/devon-current
previous=$(readlink -f "$current" || true)
activated=0
success=0
had_override=0
if [[ -f $override ]]; then cp "$override" "$workspace/previous.conf"; had_override=1; fi
cleanup() {
  result=$?
  trap - EXIT
  if [[ $activated == 1 && $success != 1 ]]; then
    echo 'Deploy falhou; restaurando a versão anterior.' >&2
    if [[ -n $previous && -d $previous ]]; then
      ln -sfn "$previous" "$current.next"
      mv -Tf "$current.next" "$current"
    else
      rm -f "$current"
    fi
    if [[ $had_override == 1 ]]; then cp "$workspace/previous.conf" "$override"; else rm -f "$override"; fi
    systemctl daemon-reload
    systemctl restart devon-ecoresort || true
  fi
  rm -rf "$workspace"
  exit "$result"
}
trap cleanup EXIT
# Limita o pacote e permite apenas links relativos internos usados pelo pnpm.
head -c 268435457 > "$workspace/release.tar.gz"
[[ $(stat -c %s "$workspace/release.tar.gz") -le 268435456 ]]
mkdir "$release"
python3 - "$workspace/release.tar.gz" "$release" <<'PY'
import os, pathlib, sys, tarfile
root = pathlib.Path(sys.argv[2]).resolve()
with tarfile.open(sys.argv[1], 'r:gz') as archive:
    members = archive.getmembers()
    if len(members) > 100000 or sum(m.size for m in members) > 1073741824:
        raise ValueError('Pacote excede o limite')
    for member in members:
        path = pathlib.PurePosixPath(member.name)
        if path.is_absolute() or '..' in path.parts or not (member.isfile() or member.isdir() or member.issym()):
            raise ValueError('Entrada não permitida: ' + member.name)
        if member.issym():
            target = pathlib.Path(os.path.abspath(root / path.parent / member.linkname))
            if pathlib.PurePosixPath(member.linkname).is_absolute() or not target.is_relative_to(root):
                raise ValueError('Link externo não permitido: ' + member.name)
    archive.extractall(sys.argv[2], members=members, filter='data')
PY
test -s "$release/server.js"
test -s "$release/.next/BUILD_ID"
[[ $(cat "$release/.deployment-revision") == "$revision" ]]
# Mantém os chunks de visitantes que ainda estão com a página anterior aberta.
if [[ -n $previous && -d $previous/.next/static ]]; then
  cp -an "$previous/.next/static/." "$release/.next/static/"
fi
chown -R devon-ecoresort:devon-ecoresort "$release"
mkdir -p "$(dirname "$override")"
activated=1
ln -sfn "$release" "$current.next"
mv -Tf "$current.next" "$current"
cat > "$override" <<'UNIT'
[Service]
WorkingDirectory=/var/www/devon-current
ExecStart=
ExecStart=/usr/bin/node /var/www/devon-current/server.js
Environment=HOSTNAME=127.0.0.1
Environment=PORT=9010
ReadWritePaths=
ReadWritePaths=/var/www/devon-current/.next
UNIT
systemctl daemon-reload
systemctl restart devon-ecoresort
ready=0
for attempt in $(seq 1 30); do
  if curl -fsS --max-time 5 http://127.0.0.1:9010/ -o "$workspace/home.html" &&
     curl -fsS --max-time 5 http://127.0.0.1:9010/projeto -o /dev/null &&
     grep -q 'Devon' "$workspace/home.html"; then ready=1; break; fi
  sleep 1
done
[[ $ready == 1 ]]
curl -fsS --max-time 15 --resolve devonecoresort.online:443:127.0.0.1 https://devonecoresort.online/ -o /dev/null
if [[ -n $previous && -d $previous ]]; then
  ln -sfn "$previous" /var/www/devon-previous
fi
success=1
echo "Publicado: $revision"

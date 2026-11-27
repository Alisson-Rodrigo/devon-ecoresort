#!/bin/bash
# Executar como root na VPS a partir da pasta que contém estes scripts.
set -euo pipefail
[[ $EUID == 0 && $# == 1 ]] || { echo 'Uso: sudo bash setup.sh chave-publica.pub'; exit 2; }
script_dir=$(cd -- "$(dirname -- "$0")" && pwd)
ssh-keygen -lf "$1" >/dev/null
backup="/root/devon-deploy-backup/ci-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup"
cp -a /etc/systemd/system/devon-ecoresort.service* "$backup/"
find /etc/nginx -type f -exec sha256sum {} + > "$backup/nginx.sha256"
if ! id devon-deploy >/dev/null 2>&1; then
  useradd --system --user-group --create-home --home-dir /var/lib/devon-deploy --shell /bin/bash devon-deploy
fi
install -o root -g root -m 755 "$script_dir/deploy.sh" /usr/local/sbin/devon-deploy
install -o root -g root -m 755 "$script_dir/ssh-entrypoint.sh" /usr/local/sbin/devon-ssh-entrypoint
# A conta pode executar somente o publicador com SHA validado pelo próprio script.
printf '%s\n' 'devon-deploy ALL=(root) NOPASSWD: /usr/local/sbin/devon-deploy' > /etc/sudoers.d/devon-deploy
chmod 440 /etc/sudoers.d/devon-deploy
visudo -cf /etc/sudoers.d/devon-deploy
install -o root -g root -m 755 -d /var/lib/devon-deploy/.ssh
{
  printf '%s ' 'restrict,command="/usr/local/sbin/devon-ssh-entrypoint"'
  cat "$1"
} > /var/lib/devon-deploy/.ssh/authorized_keys
chown root:root /var/lib/devon-deploy /var/lib/devon-deploy/.ssh/authorized_keys
chmod 755 /var/lib/devon-deploy
chmod 644 /var/lib/devon-deploy/.ssh/authorized_keys
mkdir -p /var/www/devon-releases
# Guarda o destino atual para preservar chunks e registrar o rollback inicial.
if [[ ! -e /var/www/devon-current ]]; then
  active=$(systemctl show devon-ecoresort -p WorkingDirectory --value)
  test -d "$active/.next"
  ln -s "$active" /var/www/devon-current
fi
sha256sum --check "$backup/nginx.sha256"
echo "Configuração concluída. Backup: $backup"

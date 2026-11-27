#!/bin/bash
set -euo pipefail
if [[ ${SSH_ORIGINAL_COMMAND:-} =~ ^deploy\ ([a-f0-9]{40})$ ]]; then
  exec sudo -n /usr/local/sbin/devon-deploy "${BASH_REMATCH[1]}"
fi
echo 'Permitido apenas: deploy <SHA de 40 caracteres>' >&2
exit 1

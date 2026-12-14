#!/bin/sh
# Run the Supabase CLI as the Capital Dreams account, whatever `supabase login` is set to.
# The access token lives in the macOS Keychain (service "supabase-capital-dreams"),
# never in the repo. Save or replace it once with:
#   security add-generic-password -U -s supabase-capital-dreams -a "$USER" -w
# Usage:  sh scripts/supabase-cd.sh projects list
#         sh scripts/supabase-cd.sh db query --linked -f /path/to/file.sql
set -e
token=$(security find-generic-password -s supabase-capital-dreams -w 2>/dev/null) || {
  echo "No Keychain entry 'supabase-capital-dreams'. Save the Capital Dreams access token with:" >&2
  echo '  security add-generic-password -U -s supabase-capital-dreams -a "$USER" -w' >&2
  exit 1
}
SUPABASE_ACCESS_TOKEN="$token" exec supabase "$@"

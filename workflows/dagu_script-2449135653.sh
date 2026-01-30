#! /usr/bin/env nix-shell
#! nix-shell -i bash -p httpie
http --ignore-stdin POST http://localhost:8089/api/collections/_superusers/auth-with-password identity=chris@grimtech.net password=28h9WA3wgv_ironmouse
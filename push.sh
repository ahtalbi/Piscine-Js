#!/bin/bash
set -e
MSG="$1"

git remote add gitea https://learn.zone01oujda.ma/git/ahtalbi/piscine-js.git 2>/dev/null

git add .
git commit -m "$MSG" || true

git fetch gitea main
git rebase gitea/main

git push gitea main

#!/usr/bin/env bash
# Nightly job, Windows agent (Git Bash), UE 5.8. No GPU on the agent.
# Symptoms: the test step never finishes and is killed by the 3 h job timeout,
# and there is no result file to publish. The package step before it takes a few
# seconds, exits 0 and leaves no Saved/StagedBuilds folder.
set -euo pipefail

UE_ROOT="C:/Program Files/Epic Games/UE_5.8"
PROJECT="$PWD/Lighthouse.uproject"

"$UE_ROOT/Engine/Build/BatchFiles/RunUAT.bat" BuildCookRun \
  -project="$PROJECT" -clientconfig=Shipping

"$UE_ROOT/Engine/Binaries/Win64/UnrealEditor-Cmd.exe" "$PROJECT" \
  -ExecCmds="Automation RunTests Lighthouse.Signals" -unattended -nopause

ls Saved/Automation/*.json

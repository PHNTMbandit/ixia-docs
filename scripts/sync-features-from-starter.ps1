param(
  [switch]$Watch,
  [switch]$Check
)

$ErrorActionPreference = 'Stop'
$docs = Split-Path $PSScriptRoot -Parent
$sync = Join-Path $docs '..\ixia-starter\scripts\sync-features.ps1'
if (-not (Test-Path -LiteralPath $sync)) {
  throw "ixia-starter checkout not found: $sync"
}

# The starter is the source of truth; this pulls its features into this checkout.
& $sync -DocsPath $docs -Watch:$Watch -Check:$Check

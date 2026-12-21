$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
$publicationGit = Join-Path (Get-Location) '.git-publication-sha1'
$expectedRemote = 'https://github.com/elhisse-CLPrepas/demonstration-portfolio-challenge-automne-s26.git'
$sourceRemote = git remote get-url origin
if ($LASTEXITCODE -ne 0 -or $sourceRemote -ne $expectedRemote) { throw 'Unexpected source remote' }
$sourceFormat = git rev-parse --show-object-format
if ($LASTEXITCODE -ne 0 -or $sourceFormat -ne 'sha256') { throw 'Expected SHA-256 source repository' }
if (git status --porcelain) { throw 'Commit local changes before publication' }
if (-not (Test-Path -LiteralPath $publicationGit)) {
  git init --bare --object-format=sha1 $publicationGit
  if ($LASTEXITCODE -ne 0) { throw 'Publication repository initialization failed' }
  git --git-dir=.git-publication-sha1 remote add origin $expectedRemote
  if ($LASTEXITCODE -ne 0) { throw 'Remote configuration failed' }
}
$actualRemote = git --git-dir=.git-publication-sha1 remote get-url origin
$targetFormat = git --git-dir=.git-publication-sha1 rev-parse --show-object-format
if ($actualRemote -ne $expectedRemote -or $targetFormat -ne 'sha1') { throw 'Unexpected publication repository' }
# cmd preserves binary bytes in the native export/import pipeline on Windows PowerShell.
cmd.exe /d /c "git fast-export --signed-tags=strip main | git --git-dir=.git-publication-sha1 fast-import --quiet"
if ($LASTEXITCODE -ne 0) { throw 'History conversion failed' }
git --git-dir=.git-publication-sha1 fsck --no-dangling
if ($LASTEXITCODE -ne 0) { throw 'Publication repository integrity check failed' }
node scripts/verifier-historique-publication.mjs
if ($LASTEXITCODE -ne 0) { throw 'History content verification failed' }
git --git-dir=.git-publication-sha1 push -u origin main
if ($LASTEXITCODE -ne 0) { throw 'GitHub push failed' }
$localCommit = git rev-parse main
$publishedCommit = git --git-dir=.git-publication-sha1 rev-parse main
$remoteRef = git --git-dir=.git-publication-sha1 ls-remote origin refs/heads/main
if ($LASTEXITCODE -ne 0 -or ($remoteRef -split '\s+')[0] -ne $publishedCommit) { throw 'Remote commit verification failed' }
Write-Host "Source SHA-256: $localCommit"
Write-Host "GitHub SHA-1:   $publishedCommit"

# read existing version
$version = [version](Get-Content './package.json' | ConvertFrom-Json).version
# create new version based on previous with Build+1
$bumpedVersion = [version]::new($version.Major, $version.Minor, $Version.Build + 1)

(Get-Content ./package.json) -replace $version, $bumpedVersion | Out-File -encoding ASCII ./package.json
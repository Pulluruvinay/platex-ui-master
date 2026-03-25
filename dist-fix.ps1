(Get-Content ./dist/platex/index.html) -replace 'type="module"', 'type="text/javascript" type="module"' | Out-File -encoding ASCII ./dist/platex/index.html
New-Item -Path "./dist/platex/" -Name ".well-known" -ItemType "directory" -Force
Copy-Item "./assets/apple-developer-merchantid-domain-association" -Destination "./dist/platex/.well-known/apple-developer-merchantid-domain-association"
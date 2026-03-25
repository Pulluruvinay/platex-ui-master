#!/bin/bash

# Fix module type in index.html
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' 's/type="module"/type="text\/javascript" type="module"/g' ./dist/platex/index.html
else
    # Linux
    sed -i 's/type="module"/type="text\/javascript" type="module"/g' ./dist/platex/index.html
fi

# Create .well-known directory
mkdir -p ./dist/platex/.well-known

# Copy Apple Pay domain association file
cp ./assets/apple-developer-merchantid-domain-association ./dist/platex/.well-known/apple-developer-merchantid-domain-association

echo "dist-fix completed successfully"



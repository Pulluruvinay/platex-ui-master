#!/bin/bash

# Read current version from package.json (macOS compatible)
current_version=$(grep -o '"version": "[^"]*' package.json | grep -o '[0-9][^"]*')

# Split version into major.minor.patch
IFS='.' read -ra VERSION_PARTS <<< "$current_version"
major="${VERSION_PARTS[0]}"
minor="${VERSION_PARTS[1]}"
patch="${VERSION_PARTS[2]}"

# Increment patch version
new_patch=$((patch + 1))
new_version="$major.$minor.$new_patch"

# Replace version in package.json (macOS compatible)
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/\"version\": \"$current_version\"/\"version\": \"$new_version\"/" package.json
else
    # Linux
    sed -i "s/\"version\": \"$current_version\"/\"version\": \"$new_version\"/" package.json
fi

echo "Version bumped from $current_version to $new_version"


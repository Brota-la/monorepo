#!/bin/bash

# Print all the files in the downloads folder that starts with brota-la and ends with .tar.gz and create a bash script menu to select the file, pointing as default to the last file
# Then uncompress the selected file on the apps/web folder
# create a timer to select the file and uncompress it after 4 seconds, if the user doesn't select the file, the script will exit with an error message
# if the user selects the file, the script will uncompress the file and exit with a success message
# at the end show the git status of the apps/web folder and create a menu to the user select the changed files to see the changes
# if the user selects the changed files, the script will show the changes in a diff view interactive
# now do the changes here

# FILES=$(ls -t ~/Downloads/brota-la*.tar.gz | sed 's/\.tar\.gz//')
# SELECTED_FILE=$(echo "${FILES}" | rofi -dmenu -i -p "Select the file to uncompress" -selected-row $((${#FILES[@]} - 1)))
# if [ -z "${SELECTED_FILE}" ]; then
#     echo "No file selected"
#     exit 1
# fi
# echo "Uncompressing file ${SELECTED_FILE}..."
# tar zxvf "${SELECTED_FILE}" -C apps/web --strip-components=1
# echo "File uncompressed successfully"
# exit 0



#!/bin/bash

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get all brota-la*.tar.gz files sorted by modification time (newest first)
FILES=$(ls -t ~/Downloads/brota-la*.tar.gz 2>/dev/null)

if [ -z "$FILES" ]; then
    echo -e "${RED}Error: No brota-la*.tar.gz files found in ~/Downloads/${NC}"
    exit 1
fi

# Convert to array
FILE_ARRAY=()
while IFS= read -r line; do
    FILE_ARRAY+=("$line")
done <<< "$FILES"

# Display menu
echo -e "${BLUE}=== Brota-LA Deployment Script ===${NC}"
echo -e "${YELLOW}Available files:${NC}"
echo ""

for i in "${!FILE_ARRAY[@]}"; do
    filename=$(basename "${FILE_ARRAY[$i]}")
    if [ $i -eq 0 ]; then
        echo -e "  ${GREEN}[$((i+1))]${NC} $filename ${GREEN}(default)${NC}"
    else
        echo -e "  [$((i+1))] $filename"
    fi
done

echo ""
echo -e "${YELLOW}Select a file number (default: 1) - Auto-selecting in 4 seconds...${NC}"

# Read with timeout
SELECTED=""
if read -t 4 -r SELECTED; then
    echo ""
else
    echo ""
    echo -e "${YELLOW}Timeout reached. Using default file.${NC}"
    SELECTED=1
fi

# Default to 1 if empty
if [ -z "$SELECTED" ]; then
    SELECTED=1
fi

# Validate selection
if ! [[ "$SELECTED" =~ ^[0-9]+$ ]] || [ "$SELECTED" -lt 1 ] || [ "$SELECTED" -gt "${#FILE_ARRAY[@]}" ]; then
    echo -e "${RED}Error: Invalid selection. Exiting.${NC}"
    exit 1
fi

# Get selected file
SELECTED_FILE="${FILE_ARRAY[$((SELECTED-1))]}"
echo -e "${GREEN}Selected: $(basename "$SELECTED_FILE")${NC}"
echo ""

# Check if apps/web exists
if [ ! -d "apps/web" ]; then
    echo -e "${RED}Error: apps/web directory not found${NC}"
    exit 1
fi

# Decompress file
echo -e "${BLUE}Decompressing to apps/web...${NC}"
tar -xzf "$SELECTED_FILE" -C apps/web --strip-components=1

echo -e "${GREEN}✓ Decompression successful!${NC}"
echo ""

# Show git status
echo -e "${BLUE}=== Git Status ===${NC}"
cd apps/web
git status --short

# Get changed files
CHANGED_FILES=$(git diff --name-only)
if [ -z "$CHANGED_FILES" ]; then
    echo -e "${GREEN}No changes detected.${NC}"
    exit 0
fi

echo ""
echo -e "${YELLOW}Changed files:${NC}"
CHANGED_ARRAY=()
while IFS= read -r line; do
    CHANGED_ARRAY+=("$line")
done <<< "$CHANGED_FILES"

for i in "${!CHANGED_ARRAY[@]}"; do
    echo -e "  [$((i+1))] ${CHANGED_ARRAY[$i]}"
done

echo ""
echo -e "  [a] View all changes"
echo -e "  [q] Quit"
echo ""

# Interactive diff viewer
while true; do
    echo -n "Select file number to view diff (or 'a' for all, 'q' to quit): "
    read -r DIFF_CHOICE
    
    if [ "$DIFF_CHOICE" = "q" ]; then
        echo -e "${GREEN}Exiting.${NC}"
        exit 0
    elif [ "$DIFF_CHOICE" = "a" ]; then
        echo ""
        echo -e "${BLUE}=== Showing all changes ===${NC}"
        git diff --color=always | less -R
    elif [[ "$DIFF_CHOICE" =~ ^[0-9]+$ ]] && [ "$DIFF_CHOICE" -ge 1 ] && [ "$DIFF_CHOICE" -le "${#CHANGED_ARRAY[@]}" ]; then
        SELECTED_CHANGED_FILE="${CHANGED_ARRAY[$((DIFF_CHOICE-1))]}"
        echo ""
        echo -e "${BLUE}=== Diff for $SELECTED_CHANGED_FILE ===${NC}"
        git diff --color=always "$SELECTED_CHANGED_FILE" | less -R
    else
        echo -e "${RED}Invalid selection. Try again.${NC}"
    fi
    echo ""
done

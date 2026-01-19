#!/bin/bash

# Guardian Script for Crochet Project
# Two-part validation: Pre-commit checks + Functionality guards
# Max 500 lines per file, 50 lines per function

# Note: We don't use 'set -e' because many grep commands return 1 when no match found
# We manually track errors via the ERRORS counter

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
ERRORS=0
WARNINGS=0

# ============================================================
# UTILITY FUNCTIONS
# ============================================================

print_header() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  $1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
    ((ERRORS++))
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
    ((WARNINGS++))
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

# ============================================================
# PART 1: PRE-COMMIT CHECKS (Type Safety & Linting)
# ============================================================

check_typescript() {
    print_header "TypeScript Type Checking"

    if [ -d "frontend" ]; then
        cd frontend || { print_error "Failed to enter frontend directory"; return 1; }

        local tsc_output
        local tmp
        tmp=$(mktemp)
        npx tsc --noEmit >"$tmp" 2>&1
        local status=$?
        tsc_output=$(cat "$tmp")
        rm -f "$tmp"

        if [ $status -eq 0 ]; then
            print_success "TypeScript: No type errors"
        else
            print_error "TypeScript: Type errors found"
            echo "$tsc_output"
        fi

        cd .. || return 1
    fi
}

check_eslint() {
    print_header "ESLint Checks"

    if [ -d "frontend" ]; then
        cd frontend || { print_error "Failed to enter frontend directory"; return 1; }

        if npm run lint 2>&1; then
            print_success "ESLint: No linting errors"
        else
            print_error "ESLint: Linting errors found"
        fi

        cd .. || return 1
    fi
}

check_file_length() {
    print_header "File Length Check (Max 500 lines)"

    local max_lines=500
    local violations=0

    # Check frontend TypeScript/TSX files
    if [ -d "frontend/src" ]; then
        while IFS= read -r -d '' file; do
            lines=$(wc -l < "$file")
            if [ "$lines" -gt "$max_lines" ]; then
                print_error "$file has $lines lines (max: $max_lines)"
                ((violations++))
            fi
        done < <(find frontend/src -type f \( -name "*.ts" -o -name "*.tsx" \) -print0)
    fi

    # Check backend Go files (exclude generated files like *_gen.go, *.gen.go)
    if [ -d "backend" ]; then
        while IFS= read -r -d '' file; do
            # Skip generated files
            if [[ "$file" == *"_gen.go" ]] || [[ "$file" == *".gen.go" ]] || [[ "$file" == *"/generated/"* ]]; then
                continue
            fi
            lines=$(wc -l < "$file")
            if [ "$lines" -gt "$max_lines" ]; then
                print_error "$file has $lines lines (max: $max_lines)"
                ((violations++))
            fi
        done < <(find backend -type f -name "*.go" -print0)
    fi

    if [ "$violations" -eq 0 ]; then
        print_success "All files under $max_lines lines"
    fi
}

check_function_length() {
    print_header "Function Length Check (Max 50 lines)"

    local max_lines=50
    local violations=0

    # Check TypeScript/TSX functions
    if [ -d "frontend/src" ]; then
        while IFS= read -r -d '' file; do
            # Simple heuristic: count lines between function/const and closing brace
            local in_function=0
            local func_start=0
            local func_name=""
            local line_num=0
            local brace_count=0

            while IFS= read -r line; do
                ((line_num++))

                # Detect function start
                if [[ $line =~ ^[[:space:]]*(export[[:space:]]+)?(default[[:space:]]+)?function[[:space:]]+([a-zA-Z_][a-zA-Z0-9_]*) ]] || \
                   [[ $line =~ ^[[:space:]]*(export[[:space:]]+)?const[[:space:]]+([a-zA-Z_][a-zA-Z0-9_]*)[[:space:]]*=[[:space:]]*\( ]]; then
                    if [ $in_function -eq 0 ]; then
                        in_function=1
                        func_start=$line_num
                        func_name="${BASH_REMATCH[3]:-${BASH_REMATCH[2]}}"
                        brace_count=0
                    fi
                fi

                # Count braces
                if [ $in_function -eq 1 ]; then
                    opens=$(echo "$line" | grep -o '{' | wc -l)
                    closes=$(echo "$line" | grep -o '}' | wc -l)
                    brace_count=$((brace_count + opens - closes))

                    if [ $brace_count -le 0 ] && [ $func_start -gt 0 ]; then
                        func_length=$((line_num - func_start + 1))
                        if [ $func_length -gt $max_lines ]; then
                            print_warning "$file: $func_name() is $func_length lines (max: $max_lines)"
                            ((violations++))
                        fi
                        in_function=0
                        func_start=0
                    fi
                fi
            done < "$file"
        done < <(find frontend/src -type f \( -name "*.ts" -o -name "*.tsx" \) -print0)
    fi

    if [ "$violations" -eq 0 ]; then
        print_success "All functions under $max_lines lines"
    fi
}

check_console_logs() {
    print_header "Console.log Check"

    local violations=0

    if [ -d "frontend/src" ]; then
        while IFS= read -r -d '' file; do
            if grep -n "console\.log" "$file" > /dev/null 2>&1; then
                matches=$(grep -n "console\.log" "$file")
                while IFS= read -r match; do
                    print_warning "$file:$match"
                    ((violations++))
                done <<< "$matches"
            fi
        done < <(find frontend/src -type f \( -name "*.ts" -o -name "*.tsx" \) -print0)
    fi

    if [ "$violations" -eq 0 ]; then
        print_success "No console.log statements found"
    else
        print_info "Found $violations console.log statements (remove before production)"
    fi
}

check_todo_fixme() {
    print_header "TODO/FIXME Check"

    local count=0

    if [ -d "frontend/src" ]; then
        while IFS= read -r -d '' file; do
            if grep -in "TODO\|FIXME" "$file" > /dev/null 2>&1; then
                matches=$(grep -in "TODO\|FIXME" "$file")
                while IFS= read -r match; do
                    print_info "$file:$match"
                    ((count++))
                done <<< "$matches"
            fi
        done < <(find frontend/src -type f \( -name "*.ts" -o -name "*.tsx" \) -print0)
    fi

    if [ "$count" -gt 0 ]; then
        print_info "Found $count TODO/FIXME comments"
    else
        print_success "No TODO/FIXME comments"
    fi
}

# ============================================================
# PART 2: FUNCTIONALITY GUARDS (Project-Specific)
# ============================================================

check_build() {
    print_header "Build Verification"

    if [ -d "frontend" ]; then
        cd frontend || { print_error "Failed to enter frontend directory"; return 1; }

        print_info "Running Next.js build..."
        local build_output
        if build_output=$(npm run build 2>&1); then
            print_success "Frontend build successful"
        else
            print_error "Frontend build failed"
            echo "$build_output"
        fi

        cd .. || return 1
    fi
}

check_accessibility_basics() {
    print_header "Accessibility Basics"

    local violations=0

    if [ -d "frontend/src" ]; then
        # Check for images without alt
        while IFS= read -r -d '' file; do
            if grep -n "<Image" "$file" | grep -v "alt=" > /dev/null 2>&1; then
                print_error "$file: Image component missing alt attribute"
                ((violations++))
            fi
        done < <(find frontend/src -type f -name "*.tsx" -print0)

        # Check for buttons without aria-label (simplified heuristic)
        while IFS= read -r -d '' file; do
            # Find buttons that are self-closing or have only SVG/icon content (no text)
            # and missing aria-label
            matches=$(grep -n '<button' "$file" 2>/dev/null | grep -v "aria-label" || true)
            if [ -n "$matches" ]; then
                while IFS= read -r match; do
                    # Check if the button line appears to have no text content (contains only tags/whitespace before closing)
                    if echo "$match" | grep -qE '<button[^>]*>[[:space:]]*<' || echo "$match" | grep -qE '<button[^>]*/>' ; then
                        print_warning "$file: Button may be missing accessible label - $match"
                        ((violations++))
                    fi
                done <<< "$matches"
            fi
        done < <(find frontend/src -type f -name "*.tsx" -print0)
    fi

    if [ "$violations" -eq 0 ]; then
        print_success "Basic accessibility checks passed"
    fi
}

check_required_files() {
    print_header "Required Files Check"

    local required_files=(
        "frontend/package.json"
        "frontend/tsconfig.json"
        "frontend/src/app/layout.tsx"
        "frontend/src/app/page.tsx"
    )

    for file in "${required_files[@]}"; do
        if [ -f "$file" ]; then
            print_success "$file exists"
        else
            print_error "$file is missing"
        fi
    done
}

check_env_example() {
    print_header "Environment Files Check"

    # Check if .env.example exists when .env exists
    if [ -f "frontend/.env" ] && [ ! -f "frontend/.env.example" ]; then
        print_warning "frontend/.env exists but .env.example is missing"
    fi

    if [ -f "backend/.env" ] && [ ! -f "backend/.env.example" ]; then
        print_warning "backend/.env exists but .env.example is missing"
    fi

    # Check .env is in .gitignore (match explicit .env entries, not .env.example)
    if [ -f ".gitignore" ]; then
        if grep -qE '(^|/)\.env($|[[:space:]]|\.local|\.development|\.production|\.test)' .gitignore; then
            print_success ".env files are in .gitignore"
        else
            print_error ".env files should be in .gitignore"
        fi
    fi
}

check_component_exports() {
    print_header "Component Export Check"

    local issues=0

    if [ -d "frontend/src/components" ]; then
        while IFS= read -r -d '' file; do
            # Check if file has default export
            if ! grep -q "export default" "$file"; then
                print_warning "$file: Missing default export"
                ((issues++))
            fi
        done < <(find frontend/src/components -type f -name "*.tsx" -print0)
    fi

    if [ "$issues" -eq 0 ]; then
        print_success "All components have default exports"
    fi
}

check_imports_unused() {
    print_header "Unused Imports Check (via TypeScript)"

    if [ -d "frontend" ]; then
        cd frontend || { print_error "Failed to enter frontend directory"; return 1; }

        # TypeScript with noUnusedLocals would catch this
        # For now, rely on ESLint
        print_info "Unused imports checked via ESLint"

        cd .. || return 1
    fi
}

# ============================================================
# MAIN EXECUTION
# ============================================================

run_precommit_checks() {
    print_header "PART 1: PRE-COMMIT CHECKS"
    echo ""

    check_typescript
    check_eslint
    check_file_length
    check_function_length
    check_console_logs
    check_todo_fixme
}

run_functionality_guards() {
    print_header "PART 2: FUNCTIONALITY GUARDS"
    echo ""

    check_build
    check_accessibility_basics
    check_required_files
    check_env_example
    check_component_exports
}

show_summary() {
    print_header "SUMMARY"

    if [ $ERRORS -gt 0 ]; then
        echo -e "${RED}Errors: $ERRORS${NC}"
    else
        echo -e "${GREEN}Errors: 0${NC}"
    fi

    if [ $WARNINGS -gt 0 ]; then
        echo -e "${YELLOW}Warnings: $WARNINGS${NC}"
    else
        echo -e "${GREEN}Warnings: 0${NC}"
    fi

    echo ""

    if [ $ERRORS -gt 0 ]; then
        echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        echo -e "${RED}  GUARDIAN FAILED - Fix errors before committing${NC}"
        echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        exit 1
    else
        echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        echo -e "${GREEN}  GUARDIAN PASSED - Ready to commit${NC}"
        echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    fi
}

main() {
    echo ""
    echo -e "${BLUE}╔════════════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║          CROCHET PROJECT GUARDIAN                  ║${NC}"
    echo -e "${BLUE}╚════════════════════════════════════════════════════╝${NC}"

    # Parse arguments
    case "${1:-all}" in
        "precommit"|"pre")
            run_precommit_checks
            ;;
        "functionality"|"func")
            run_functionality_guards
            ;;
        "all"|"")
            run_precommit_checks
            run_functionality_guards
            ;;
        "help"|"-h"|"--help")
            echo ""
            echo "Usage: ./guardian.sh [command]"
            echo ""
            echo "Commands:"
            echo "  all          Run all checks (default)"
            echo "  precommit    Run only pre-commit checks"
            echo "  functionality Run only functionality guards"
            echo "  help         Show this help message"
            echo ""
            exit 0
            ;;
        *)
            echo "Unknown command: $1"
            echo "Run './guardian.sh help' for usage"
            exit 1
            ;;
    esac

    show_summary
}

main "$@"

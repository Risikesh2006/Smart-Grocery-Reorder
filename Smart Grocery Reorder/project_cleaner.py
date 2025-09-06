import os
import re
import json

# List of watermark packages or keywords to remove
WATERMARKS = ["lovable-tagger", "componentTagger"]

# Extensions of source files to scan
CODE_EXTENSIONS = [".js", ".ts", ".tsx", ".jsx"]

def clean_code_file(filepath):
    """Remove watermark imports and usage from code files."""
    try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
            lines = f.readlines()

        cleaned_lines = []
        for line in lines:
            if any(w in line for w in WATERMARKS):
                continue  # skip watermark line
            cleaned_lines.append(line)

        with open(filepath, "w", encoding="utf-8") as f:
            f.writelines(cleaned_lines)

    except Exception as e:
        print(f"⚠️ Skipping {filepath}: {e}")

def clean_package_json():
    """Remove watermark dependencies from package.json."""
    if not os.path.exists("package.json"):
        return
    with open("package.json", "r", encoding="utf-8") as f:
        data = json.load(f)

    for key in ["dependencies", "devDependencies"]:
        if key in data:
            for w in WATERMARKS:
                if w in data[key]:
                    print(f"🗑 Removing {w} from {key}")
                    data[key].pop(w, None)

    with open("package.json", "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

def clean_package_lock():
    """Remove watermark packages from package-lock.json if present."""
    if not os.path.exists("package-lock.json"):
        return
    with open("package-lock.json", "r", encoding="utf-8") as f:
        data = json.load(f)

    def remove_keys(obj):
        if isinstance(obj, dict):
            return {k: remove_keys(v) for k, v in obj.items()
                    if not any(w in k for w in WATERMARKS)}
        elif isinstance(obj, list):
            return [remove_keys(x) for x in obj]
        return obj

    cleaned = remove_keys(data)
    with open("package-lock.json", "w", encoding="utf-8") as f:
        json.dump(cleaned, f, indent=2)

def clean_project(root="."):
    """Scan entire project and clean watermarks."""
    print("🔎 Cleaning project of watermarks...")
    for subdir, _, files in os.walk(root):
        for file in files:
            if any(file.endswith(ext) for ext in CODE_EXTENSIONS):
                clean_code_file(os.path.join(subdir, file))

    clean_package_json()
    clean_package_lock()
    print(" Watermarks removed successfully!")

if __name__ == "__main__":
    clean_project(".")

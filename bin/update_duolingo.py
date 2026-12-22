"""Write French progress from Duolingo to _data/duolingo.yml.

The username comes from the DUOLINGO_USERNAME environment variable and is never
printed or saved. The endpoint is unofficial, so on any problem the script stops
without touching the existing file.
"""

import datetime
import json
import os
import sys
import urllib.parse
import urllib.request

OUTPUT = "_data/duolingo.yml"


def fetch(username):
    query = urllib.parse.urlencode({"username": username, "fields": "users{streak,courses{learningLanguage,xp}}"})
    request = urllib.request.Request(
        "https://www.duolingo.com/2017-06-30/users?" + query, headers={"User-Agent": "Mozilla/5.0"}
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def progress(data):
    users = data.get("users") or []
    if not users:
        raise ValueError("no public Duolingo profile matches DUOLINGO_USERNAME")
    french = [c for c in users[0].get("courses") or [] if c.get("learningLanguage") == "fr"]
    if not french:
        raise ValueError("the profile has no French course, or its courses are private")
    return sum(int(c["xp"]) for c in french), int(users[0]["streak"])


def main():
    username = os.environ.get("DUOLINGO_USERNAME", "").strip()
    if not username:
        print("::notice::DUOLINGO_USERNAME is not set, so there is nothing to update.")
        return
    try:
        xp, streak = progress(fetch(username))
    except Exception as error:  # Only the type for network errors: their text can contain the URL.
        sys.exit(f"Duolingo update failed: {error if isinstance(error, ValueError) else type(error).__name__}")

    numbers = f'french_xp: "{xp:,}"\nstreak: "{streak:,}"\n'
    try:
        with open(OUTPUT, encoding="utf-8") as file:
            if numbers in file.read():
                print("No change.")
                return
    except FileNotFoundError:
        pass
    with open(OUTPUT, "w", encoding="utf-8", newline="\n") as file:
        file.write("# Written by .github/workflows/update-duolingo.yml. Edits are overwritten.\n")
        file.write(numbers + f"updated: {datetime.date.today():%Y-%m-%d}\n")
    print("Updated.")


if __name__ == "__main__":
    main()
